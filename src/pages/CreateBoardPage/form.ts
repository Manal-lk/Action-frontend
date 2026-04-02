import type {TCreateBoard} from "@/types/board.type";

export const prepareFormData = (data: TCreateBoard, image: string) : FormData => {
    const formData = new FormData();

    formData.append("boardCreation", new Blob([JSON.stringify(data)], { type: "application/json" }));

    return formData;
}

export const prepareUpdateFormData = (data: TCreateBoard, image: string) : FormData => {
    const formData = new FormData();

    formData.append("boardUpdate", new Blob([JSON.stringify(data)], { type: "application/json" }));

    return formData;
}