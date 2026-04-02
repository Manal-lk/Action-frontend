import React from 'react';
import {Box} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import StarIcon from '@/assets/icons/card-star.svg?react';
import MenuIcon from '@/assets/icons/card-menu.svg?react';
import MembersIcon from '@/assets/icons/card-members.svg?react';
import BoardsIcon from '@/assets/icons/card-boards.svg?react';
import ClockIcon from '@/assets/icons/clock.svg?react';
import {
    Abbreviation,
    Actions,
    Avatar,
    BadgeGroup,
    BoardsBadge,
    BoardsIconBox,
    BoardsText,
    CardContainer,
    ClockIconBox,
    ContentColumn,
    DescriptionText,
    FooterRow,
    HeaderRow,
    MembersBadge,
    MembersIconBox,
    MembersText,
    MenuButton,
    MenuIconBox,
    StarButton,
    StarIconBox,
    TimeGroup,
    TimeText,
    TitleText,
} from './WorkspaceCard.styled';

export interface WorkspaceCardProps {
    /** Workspace abbreviation (2-3 letters) */
    abbreviation: string;
    /** Workspace title */
    title: string;
    /** Workspace description */
    description: string;
    /** Number of members */
    membersCount: number;
    /** Number of boards */
    boardsCount: number;
    /** Last updated date label */
    lastUpdated: string;
    /** Whether the workspace is starred/favorited */
    isStarred?: boolean;
    /** Optional icon component to display instead of abbreviation */
    icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    /** Callback when star button is clicked */
    onStarClick?: () => void;
    /** Callback when menu button is clicked */
    onMenuClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Callback when card is clicked */
    onClick?: () => void;
}

const WorkspaceCard: React.FC<WorkspaceCardProps> = ({
                                                         abbreviation,
                                                         title,
                                                         description,
                                                         membersCount,
                                                         boardsCount,
                                                         lastUpdated,
                                                         isStarred = false,
                                                         icon,
                                                         onStarClick,
                                                         onMenuClick,
                                                         onClick,
                                                     }) => {
    const {t} = useTranslation();
    
    return (
        <CardContainer cursor={onClick ? 'pointer' : 'default'} onClick={onClick}>
            {/* Header Section: Avatar + Actions */}
            <HeaderRow>
                {/* Avatar */}
                <Avatar>
                    {icon ? (
                        <Box as={icon} w="100%" h="100%"/>
                    ) : (
                        <Abbreviation>{abbreviation}</Abbreviation>
                    )}
                </Avatar>

                {/* Action Buttons */}
                <Actions>
                    <StarButton
                        aria-label={isStarred ? t('workspaceCard.unstarWorkspace') : t('workspaceCard.starWorkspace')}
                        onClick={(e) => {
                            e.stopPropagation();
                            onStarClick?.();
                        }}
                    >
                        <StarIconBox as={StarIcon} $isStarred={isStarred}/>
                    </StarButton>

                    <MenuButton
                        aria-label={t('workspaceCard.workspaceMenu')}
                        onClick={(e) => {
                            e.stopPropagation();
                            onMenuClick?.(e);
                        }}
                    >
                        <MenuIconBox as={MenuIcon}/>
                    </MenuButton>
                </Actions>
            </HeaderRow>

            {/* Content Section: Title + Description */}
            <ContentColumn>
                <TitleText>{title}</TitleText>
                <DescriptionText>{description}</DescriptionText>
            </ContentColumn>

            {/* Footer Section: Badges */}
            <FooterRow>
                <BadgeGroup>
                    {/* Members Badge */}
                    <MembersBadge>
                        <MembersIconBox as={MembersIcon}/>
                        <MembersText>{membersCount} {t('workspaceCard.members')}</MembersText>
                    </MembersBadge>

                    {/* Boards Badge */}
                    <BoardsBadge>
                        <BoardsIconBox as={BoardsIcon}/>
                        <BoardsText>{boardsCount} {t('workspaceCard.boards')}</BoardsText>
                    </BoardsBadge>
                </BadgeGroup>

                <TimeGroup>
                    <ClockIconBox as={ClockIcon}/>
                    <TimeText>{lastUpdated}</TimeText>
                </TimeGroup>
            </FooterRow>
        </CardContainer>
    );
};

export default WorkspaceCard;