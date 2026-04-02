export interface CommentDto {
  id: number;
  message: string;
  user: UserSimplifiedDto;
  createdAt: string;
  updatedAt: string;
}

export interface UserSimplifiedDto {
  id: number;
  name: string;
  fullName: string;
  mail: string;
  username: string;
}

export interface CreateCommentDto {
  message: string;
}

export interface UpdateCommentDto {
  message: string;
}
