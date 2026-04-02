import { createContext } from 'react';
import type {Board} from "@/types";
import type {KanbanDragContext} from "types/kanban.type.ts";

export const BoardContext = createContext<{ board: Board, dragContext?: KanbanDragContext }>({
    board: {
        columns: []
    },
    dragContext: undefined,
});
