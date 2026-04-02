import React, {useEffect, useState} from 'react';
import {Drawer, Portal} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import CloseIcon from '@/assets/icons/close-modal.svg?react';
import {DatePicker} from '@/components/ui/DatePicker';
import {ComboboxInput} from '@/components/ui/ComboboxInput';
import {Select} from '@/components/ui/Select';
import {
    ApplyButton,
    ClearButton,
    DateFieldWrapper,
    DateLabel,
    DateRangeWrapper,
    DrawerContentWrapper,
    DrawerFooter,
    DrawerHeaderRow,
    DrawerTitle,
    FieldWrapper,
    FilterLabel,
    FilterSection,
    FooterButtonGroup,
    HeaderCloseButton,
} from './FilterDrawer.styled';
import {ActionDueIn, type ActionFilter} from "types/board.type.ts";
import {useGetUsersWithAccessToBoardQuery} from "services/apis/users.api.ts";
import {useParams} from "react-router-dom";
import {useGetSimplifiedColumnsByBoardIdQuery} from "services/apis/columns.api.ts";

export interface FilterDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onApplyFilters?: (filters: ActionFilter) => void;
    onClearFilters?: () => void;
}

const DEFAULT_DUE_DATE_OPTIONS = [
    { id: ActionDueIn.TODAY, label: 'Today' },
    { id: ActionDueIn.THIS_WEEK, label: 'This Week' },
    { id: ActionDueIn.THIS_MONTH, label: 'This Month' },
    { id: ActionDueIn.OVERDUE, label: 'Overdue' },
];

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
    isOpen,
    onClose,
    onApplyFilters,
    onClearFilters,
}) => {
    const { boardId } = useParams();
    const { t } = useTranslation();
    const [filters, setFilters] = useState<ActionFilter>({
        assigneeIds: undefined,
        columnId: undefined,
        startDueDate: undefined,
        endDueDate: undefined,
        dueIn: undefined,
    });

    const { data: columnOptions } = useGetSimplifiedColumnsByBoardIdQuery(Number(boardId!), {
        skip: !boardId,
    });
    const { data: boardUsers } = useGetUsersWithAccessToBoardQuery({
        boardId: boardId!,
    }, {
        skip: !boardId,
    });


    const handleApply = () => {
        onApplyFilters?.(filters);
        onClose();
    };

    const handleClear = () => {
        setFilters({
            assigneeIds: undefined,
            columnId: undefined,
            startDueDate: undefined,
            endDueDate: undefined,
            dueIn: undefined,
        });
        onClearFilters?.();
    };

    const hasActiveFilters =
        (filters.assigneeIds?.length ?? 0) > 0 ||
        filters.columnId !== undefined ||
        filters.startDueDate !== undefined ||
        filters.endDueDate !== undefined ||
        filters.dueIn !== undefined;

    useEffect(() => {
        if (filters.dueIn !== undefined) {
            setFilters({
                ...filters,
                startDueDate: undefined,
                endDueDate: undefined,
            })
        }
    }, [filters.dueIn]);

    return (
        <Drawer.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()} placement="end" size="sm">
            <Portal>
                <Drawer.Backdrop />
                <Drawer.Positioner>
                    <Drawer.Content>
                        <DrawerContentWrapper>
                            {/* Header */}
                            <DrawerHeaderRow>
                                <DrawerTitle>{t('filter.title', 'Filter Criteria')}</DrawerTitle>
                                <Drawer.CloseTrigger asChild>
                                    <HeaderCloseButton type="button" aria-label={t('common.close')}>
                                        <CloseIcon />
                                    </HeaderCloseButton>
                                </Drawer.CloseTrigger>
                            </DrawerHeaderRow>

                            {/* Filter Content */}
                            <FilterSection>
                                {/* Assignee - multi-select Combobox with Tags */}
                                <ComboboxInput
                                    label={t('action.labels.assignee', 'Assignee')}
                                    options={boardUsers?.content?.map((user) => ({ id: user.id.toString(), value: user.id, label: user.name })) || []}
                                    value={filters.assigneeIds?.map((assigneeId) => assigneeId.toString()) || []}
                                    onValueChange={(v) => setFilters((prev) => ({ ...prev, assigneeIds: v.map(Number)}))}
                                    placeholder={t('filter.placeholders.assignee', 'Select assignee')}
                                    emptyMessage={t('filter.noResults', 'No results found')}
                                />

                                {/* Status / Column */}
                                <Select
                                    label={t('filter.status', 'Status / Column')}
                                    options={columnOptions?.map((option) => ({id: option.id.toString(), label: option.name})) || []}
                                    value={filters.columnId?.toString()}
                                    onValueChange={(v) => setFilters((prev) => ({ ...prev, columnId: Number(v) }))}
                                    placeholder={t('filter.placeholders.status', 'Select status')}
                                />

                                {/* Action Date - From/To side-by-side (Figma) */}
                                <FieldWrapper>
                                    <FilterLabel>{t('filter.actionDate', 'Action Date')}</FilterLabel>
                                    <DateRangeWrapper>
                                        <DateFieldWrapper>
                                            <DateLabel>{t('filter.from', 'From')}</DateLabel>
                                            <DatePicker
                                                value={filters.startDueDate}
                                                disabled={filters.dueIn !== undefined}
                                                onChange={(date) => setFilters((prev) => ({ ...prev, startDueDate: date || undefined}))}
                                            />
                                        </DateFieldWrapper>
                                        <DateFieldWrapper>
                                            <DateLabel>{t('filter.to', 'To')}</DateLabel>
                                            <DatePicker
                                                value={filters.endDueDate}
                                                disabled={filters.dueIn !== undefined}
                                                onChange={(date) => setFilters((prev) => ({ ...prev, endDueDate: date || undefined}))}
                                            />
                                        </DateFieldWrapper>
                                    </DateRangeWrapper>
                                </FieldWrapper>

                                {/* Due Date */}
                                <Select
                                    label={t('filter.dueDate', 'Due Date')}
                                    options={DEFAULT_DUE_DATE_OPTIONS}
                                    value={filters.dueIn}
                                    onValueChange={(v) => setFilters((prev) => ({ ...prev, dueIn: v }))}
                                    placeholder={t('filter.placeholders.dueDate', 'Select due date')}
                                />
                            </FilterSection>

                            {/* Footer */}
                            <DrawerFooter>
                                <FooterButtonGroup>
                                    <ClearButton
                                        type="button"
                                        onClick={handleClear}
                                        disabled={!hasActiveFilters}
                                    >
                                        {t('filter.clearAll', 'Clear All')}
                                    </ClearButton>
                                    <ApplyButton type="button" onClick={handleApply}>
                                        {t('filter.applyFilters', 'Apply Filters')}
                                    </ApplyButton>
                                </FooterButtonGroup>
                            </DrawerFooter>
                        </DrawerContentWrapper>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    );
};
