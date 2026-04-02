import React, {useCallback, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import type {TrelloCustomFieldDefinition} from "@/types/trello.type";
import {useGetAllCustomFieldOptionsByTypeQuery} from "@/services/apis/custom-fields";
import {CustomFieldsType} from "@/types/custom-fields.type";
import {ActionButton} from "./TrelloImportDialog.styled";
import {
  ArrowIcon,
  ButtonGroup,
  CloseButton,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  InfoText,
  ItemMappingList,
  ItemMappingRow,
  MemberFullName,
  MemberUsername,
  PlatformItemWrapper,
  TrelloItemInfo,
} from "./MemberMappingDialog.styled";
import ArrowRightIcon from "@/assets/icons/pagination-arrow-right.svg?react";
import {Select, type SelectOption} from "components/ui/Select";

export interface CustomFieldMapping {
  trelloCustomFieldId: string;
  platformCustomFieldType?: string; // Field type like "PRIORITY"
  optionMappings?: Map<string, number>; // Trello option ID -> Platform option ID
}

interface CustomFieldMappingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  trelloCustomFields: TrelloCustomFieldDefinition[];
  onConfirm: (mappings: Map<string, CustomFieldMapping>) => void;
}

export const CustomFieldMappingDialog: React.FC<
  CustomFieldMappingDialogProps
> = ({ isOpen, onClose, trelloCustomFields, onConfirm }) => {
  const { t } = useTranslation();
  const [mappings, setMappings] = useState<Map<string, CustomFieldMapping>>(
    new Map(),
  );
  const [currentStep, setCurrentStep] = useState<
    "fields" | { field: TrelloCustomFieldDefinition }
  >("fields");

  // Fetch platform custom fields
  const { data: platformCustomFieldOptions = [] } =
    useGetAllCustomFieldOptionsByTypeQuery(
      { type: CustomFieldsType.PRIORITY },
      { skip: !isOpen },
    );

  // Reset state when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setMappings(new Map());
      setCurrentStep("fields");
    }
  }, [isOpen]);

  const handleFieldSelect = useCallback(
    (trelloFieldId: string, platformFieldId?: string) => {
      const newMappings = new Map(mappings);

      if (platformFieldId) {
        const existingMapping = newMappings.get(trelloFieldId);
        newMappings.set(trelloFieldId, {
          trelloCustomFieldId: trelloFieldId,
          platformCustomFieldType: platformFieldId,
          optionMappings: existingMapping?.optionMappings || new Map(),
        });
      } else {
        newMappings.delete(trelloFieldId);
      }

      setMappings(newMappings);
    },
    [mappings],
  );

  const handleMapOptions = (field: TrelloCustomFieldDefinition) => {
    setCurrentStep({ field });
  };

  const handleOptionSelect = useCallback(
    (fieldId: string, trelloOptionId: string, platformOptionId?: string) => {
      const newMappings = new Map(mappings);
      const fieldMapping = newMappings.get(fieldId);

      if (!fieldMapping) return;

      const optionMappings = new Map(fieldMapping.optionMappings || new Map());

      if (platformOptionId) {

        optionMappings.set(trelloOptionId, platformOptionId);
      } else {
        optionMappings.delete(trelloOptionId);
      }

      newMappings.set(fieldId, {
        ...fieldMapping,
        optionMappings,
      });

      setMappings(newMappings);
    },
    [mappings],
  );

  const handleBackToFields = () => {
    setCurrentStep("fields");
  };

  const handleConfirm = () => {
    onConfirm(mappings);
  };

  const handleSkip = () => {
    onConfirm(new Map());
  };

  if (!isOpen) return null;

  // Render field mapping step
  if (currentStep === "fields") {
    return (
      <DialogOverlay>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {t("trello.customFieldMapping.title", "Map Custom Fields")}
            </DialogTitle>
            <CloseButton onClick={onClose}>×</CloseButton>
          </DialogHeader>

          <DialogBody>
            <InfoText>
              {t(
                "trello.customFieldMapping.info",
                "Map Trello custom fields to your platform's custom fields. For fields with options, you'll be able to map individual options on the next step.",
              )}
            </InfoText>

            <ItemMappingList>
              {trelloCustomFields.map((field) => {
                const mapping = mappings.get(field.id);
                const selectedValue = mapping?.platformCustomFieldType ?? undefined;

                // Platform only supports PRIORITY custom field type for now
                const options: SelectOption[] = [
                  {
                    id: "PRIORITY",
                    label: "Priority",
                  },
                ];

                return (
                  <div key={field.id}>
                    <ItemMappingRow>
                      <TrelloItemInfo>
                        <MemberUsername>{field.name}</MemberUsername>
                        <MemberFullName>
                          Type: {field.type}
                          {field.options &&
                            ` (${field.options.length} options)`}
                        </MemberFullName>
                      </TrelloItemInfo>

                      <ArrowIcon>
                        <ArrowRightIcon />
                      </ArrowIcon>

                      <PlatformItemWrapper>
                        <Select
                            label=""
                            options={options}
                            value={selectedValue}
                            onValueChange={(value) =>
                                handleFieldSelect(field.id, value)
                            }
                            placeholder={t(
                                "trello.customFieldMapping.searchField",
                                "Select field...",
                            )}
                        />
                      </PlatformItemWrapper>
                    </ItemMappingRow>

                    {/* Show "Map Options" button for list-type fields that are mapped */}
                    {field.type === "list" &&
                      field.options &&
                      mapping?.platformCustomFieldType && (
                        <div style={{ marginTop: "8px", marginLeft: "16px" }}>
                          <ActionButton
                            $variant="secondary"
                            onClick={() => handleMapOptions(field)}
                            style={{
                              fontSize: "14px",
                              padding: "6px 12px",
                            }}
                          >
                            {t(
                              "trello.customFieldMapping.mapOptions",
                              "Map Options",
                            )}{" "}
                            ({field.options.length})
                          </ActionButton>
                        </div>
                      )}
                  </div>
                );
              })}
            </ItemMappingList>

            {mappings.size < trelloCustomFields.length && (
              <InfoText style={{ marginTop: "16px" }}>
                {t(
                  "trello.customFieldMapping.unmappedInfo",
                  `${trelloCustomFields.length - mappings.size} field(s) unmapped. Custom field values for unmapped fields will not be imported.`,
                )}
              </InfoText>
            )}
          </DialogBody>

          <DialogFooter>
            <ButtonGroup>
              <ActionButton $variant="secondary" onClick={handleSkip}>
                {t("trello.customFieldMapping.skip", "Skip")}
              </ActionButton>
              <ActionButton $variant="primary" onClick={handleConfirm}>
                {t("trello.customFieldMapping.confirm", "Confirm & Import")}
              </ActionButton>
            </ButtonGroup>
          </DialogFooter>
        </DialogContent>
      </DialogOverlay>
    );
  }

  // Render option mapping step
  const field = currentStep.field;
  const fieldMapping = mappings.get(field.id);

  return (
    <DialogOverlay>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t(
              "trello.customFieldMapping.mapOptionsTitle",
              `Map Options: ${field.name}`,
            )}
          </DialogTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </DialogHeader>

        <DialogBody>
          <InfoText>
            {t(
              "trello.customFieldMapping.optionsInfo",
              "Map the options from this Trello field to your platform's options.",
            )}
          </InfoText>

          <ItemMappingList>
            {field.options?.map((option) => {
              const selectedValue = fieldMapping?.optionMappings?.get(option.id)?.toString() ?? undefined;

              // Convert platform custom field options to ComboboxInputOption format
              const platformOptions: SelectOption[] =
                platformCustomFieldOptions.map((opt) => ({
                  id: opt.id!.toString(),
                  label: opt.label,
                }));

              return (
                <ItemMappingRow key={option.id}>
                  <TrelloItemInfo>
                    <MemberUsername>{option.value.text}</MemberUsername>
                    <MemberFullName>
                      Color: {option.color || "none"}
                    </MemberFullName>
                  </TrelloItemInfo>

                  <ArrowIcon>
                    <ArrowRightIcon />
                  </ArrowIcon>

                  <PlatformItemWrapper>
                    <Select
                        label=""
                        options={platformOptions}
                        value={selectedValue}
                        onValueChange={(value) =>
                            handleOptionSelect(field.id, option.id, value)
                        }
                        placeholder={t(
                            "trello.customFieldMapping.searchOption",
                            "Select option...",
                        )}
                    />
                  </PlatformItemWrapper>
                </ItemMappingRow>
              );
            })}
          </ItemMappingList>
        </DialogBody>

        <DialogFooter>
          <ButtonGroup>
            <ActionButton $variant="secondary" onClick={handleBackToFields}>
              {t("common.back", "Back")}
            </ActionButton>
            <ActionButton $variant="primary" onClick={handleBackToFields}>
              {t("common.done", "Done")}
            </ActionButton>
          </ButtonGroup>
        </DialogFooter>
      </DialogContent>
    </DialogOverlay>
  );
};
