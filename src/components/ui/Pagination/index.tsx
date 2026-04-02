import React from 'react';
import {type TPageCriteria} from 'types/page.type';
import {ButtonGroup, Pagination} from "@chakra-ui/react";
import {
    PaginationNavButton,
    PaginationPageButton,
    PaginationPageLabel
} from "containers/WorkspaceContainer/WorkspaceContainer.styled";
import ArrowLeftIcon from "assets/icons/pagination-arrow-left.svg?react";
import ArrowRightIcon from "assets/icons/pagination-arrow-right.svg?react";

interface PaginationProps extends TPageCriteria {
    count?: number;
    setPageCriteria: (pageCriteria: TPageCriteria) => void;
}

export const PaginationItem: React.FC<PaginationProps> = ({
                                                              count,
                                                              size,
                                                              page,
                                                              setPageCriteria,
                                                          }: PaginationProps) => {
    const updatePageCriteria = (page: number, size: number): void => {
        setPageCriteria({page, size});
    };

    const updatePageNumber = (event: React.ChangeEvent<unknown>): void => {
        const {page: pageValue} = event;
        updatePageCriteria(pageValue - 1, size);
    };
    return (
        <Pagination.Root count={count} pageSize={size} page={page + 1} onPageChange={(e) => updatePageNumber(e)}>
            <ButtonGroup variant="outline" size="sm">
                <Pagination.PrevTrigger asChild>
                    <PaginationNavButton aria-label="Previous page">
                        <ArrowLeftIcon/>
                    </PaginationNavButton>
                </Pagination.PrevTrigger>

                <Pagination.Items
                    render={(item) => (
                        <PaginationPageButton
                            key={`${item.type}-${item.value}`}
                            $isActive={item.type === "page" && item.value === page + 1}
                        >
                            <PaginationPageLabel
                                $isActive={item.type === "page" && item.value === page + 1}>
                                {item.value}
                            </PaginationPageLabel>

                        </PaginationPageButton>
                    )}
                />
                <Pagination.NextTrigger asChild>
                    <PaginationNavButton aria-label="Next page">
                        <ArrowRightIcon/>
                    </PaginationNavButton>
                </Pagination.NextTrigger>
            </ButtonGroup>
        </Pagination.Root>
    );
};
