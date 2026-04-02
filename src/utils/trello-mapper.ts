import type { TrelloImportData } from "@/types/trello.type";
import type {
  BoardImport,
  Column,
  Action,
  CustomFieldDefinition,
} from "@/types/kanban.type";
import type { CustomFieldMapping } from "@/components/dialogs/CustomFieldMappingDialog";

/**
 * Maps Trello board data to BoardImport format
 * @param trelloData - The Trello board data fetched from the API
 * @param memberMappings - Map of Trello member IDs to platform user IDs
 * @param customFieldMappings - Map of Trello custom field IDs to platform custom field mappings
 */
export function mapTrelloBoardToImport(
  trelloData: TrelloImportData,
  memberMappings: Map<string, number> = new Map(),
  customFieldMappings: Map<string, CustomFieldMapping> = new Map(),
): BoardImport {

  // Sort lists by position
  const sortedLists = [...trelloData.lists].sort((a, b) => a.pos - b.pos);

  // Create a custom field definitions lookup map
  const customFieldsMap = new Map(
    (trelloData.customFields || []).map((field) => [field.id, field]),
  );

  // Map lists to columns with their cards
  const columns: Column[] = sortedLists.map((list, index) => {
    // Get all cards for this list
    const listCards = trelloData.cards.filter(
      (card) => card.idList === list.id,
    );

    // Sort cards by position
    const sortedCards = [...listCards].sort((a, b) => a.pos - b.pos);

    // Map cards to actions
    const actions: Action[] = sortedCards.map((card, cardIndex) => {
      // Get the first assigned member (if any) as the primary assignee
      const primaryMemberId =
        card.idMembers && card.idMembers.length > 0 ? card.idMembers[0] : null;

      const primaryMappedUserId = primaryMemberId
        ? memberMappings.get(primaryMemberId)
        : undefined;

      // Map all assigned members
      const assignedMembers =
        card.idMembers?.map((memberId) => ({
            id: memberMappings.get(memberId) ?? null, // Use mapped user ID or null if unmapped
        })).filter(member => member.id != null) || [];

      // Map Trello checklists to our checklist format
      const checkLists =
        card.checklists?.map((checklist) => ({
          id: undefined, // Will be assigned by backend
          title: checklist.name,
          items: checklist.checkItems.map((item) => ({
            id: undefined, // Will be assigned by backend
            description: item.name,
            checked: item.state === "complete",
          })),
        })) || [];

      let priority: any = undefined

      //todo when processing mapped custom fields get based on id instead of type
      // Process custom field values for this card and extract priority - to be reviewed when custom field functionality is implemented
      const customFieldValues =
        card.customFieldItems
          ?.map((fieldItem) => {
            const fieldMapping = customFieldMappings.get(
              fieldItem.idCustomField,
            );
            const fieldDef = customFieldsMap.get(fieldItem.idCustomField);
            if (!fieldDef) return null;

            let value: string | number | boolean = "";
            let optionLabel: string | undefined = undefined;

            // Handle list type - map through option mappings if available
            if (fieldItem.idValue && fieldDef.type === "list") {
              const trelloOption = fieldDef.options?.find(
                (opt) => opt.id === fieldItem.idValue,
              );
              optionLabel = trelloOption?.value.text;

              const mappedOptionId = fieldMapping?.optionMappings?.get(
                fieldItem.idValue,
              );
              if (mappedOptionId) {
                value = mappedOptionId; // Store the mapped option ID
              } else {
                // No mapping - use the Trello option text value
                value = optionLabel || "";
              }
            } else if (fieldItem.value) {
              // For other field types, extract the value
              if (fieldItem.value.text) {
                value = fieldItem.value.text;
              } else if (fieldItem.value.number) {
                value = parseFloat(fieldItem.value.number);
              } else if (fieldItem.value.date) {
                value = fieldItem.value.date;
              } else if (fieldItem.value.checked) {
                value = fieldItem.value.checked === "true";
              }
            }

            if (value === "" || value === null) return null;

            // If this is a PRIORITY field, extract it to the priority attribute
            if (fieldMapping?.platformCustomFieldType === "PRIORITY") {
              priority = {
                id: Number.isNaN(value) ? null : Number(value),
                label: optionLabel || String(value),
                value: value,
              };
              return null; // Don't include in customFieldValues
            }

            return {
              customFieldType:
                fieldMapping?.platformCustomFieldType ??
                fieldDef.name.toUpperCase(), // Use uppercase name for unmapped fields
              customFieldName: fieldDef.name, // Always include name for reference
              type: fieldDef.type,
              value,
            };
          })
          .filter((v) => v !== null) || [];

      return {
        id: null,
        title: card.name,
        description: card.desc || undefined,
        dueDate: card.due ? new Date(card.due) : undefined,
        offset: cardIndex, // Position within column
        assignee: primaryMappedUserId ? {
            id: primaryMappedUserId
          } : undefined, // Use mapped user ID
        members: assignedMembers, // All assigned members
        boardColumn: {
          name: list.name,
        },
        priority: priority,
        estimation: undefined, // Trello doesn't have estimation by default
        checkLists: checkLists,
        customFieldValues: []/*todo: replace with this once custom fields are implemented => customFieldValues as any*/,
        completed: false, //To be determined based on Trello card state
      };
    });

    return {
      id: 0, // Will be assigned by backend
      name: list.name,
      offset: index, // Position of column
      actions: actions,
    };
  });

  // Map all board members with their mappings
  const boardMembers = trelloData.members.map((member) => {
    const mappedUserId = memberMappings.get(member.id);
    return {
      id: mappedUserId ?? null,
    };
  }).filter(member => member.id != null); // Filter out unmapped members

  // Map ALL custom fields (including unmapped ones)
  const allCustomFields: CustomFieldDefinition[] = [];

  // Include all Trello custom fields
  (trelloData.customFields || []).forEach((trelloField) => {
    const mapping = customFieldMappings.get(trelloField.id);

    // Map options if it's a list type field
    let options = undefined;
    if (trelloField.type === "list" && trelloField.options) {
      options = trelloField.options.map((trelloOption) => {
        const mappedOptionId = mapping?.optionMappings?.get(trelloOption.id);

        return {
          id: mappedOptionId ?? null, // null if not mapped - signals it should be created
          label: trelloOption.value.text,
        };
      });
    }

    allCustomFields.push({
      id: undefined, // Always undefined for imports - backend will assign //todo base on id instead of type for existing mappings
      name: trelloField.name,
      type: (mapping?.platformCustomFieldType ??
        trelloField.name.toUpperCase()) as any, // Use uppercase name for unmapped fields
      options,
    });
  });


  return {
    name: trelloData.board.name,
    description: trelloData.board.desc || undefined,
    columns: columns,
    members: boardMembers,
    customFields: undefined /*todo: replace with this once custom fields are implemented => allCustomFields.length > 0 ? allCustomFields : undefined*/,
  };
}
