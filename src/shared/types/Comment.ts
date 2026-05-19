import { TPost } from './Post';

export type TComment = Omit<TPost, 'title'> & {
    email: string;
    name: string;
};
