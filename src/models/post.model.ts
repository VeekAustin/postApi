import { Schema, model } from 'mongoose';
import { IPost } from '../types/post.types';

const PostSchema = new Schema<IPost>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            maxlength: [100, 'Title cannot exceed 100 characters']
        },
        content: { type: String, required: true },
        author: {type: String, required: true },
        tags: { type: [String], default: [] },
        published: { type: Boolean, default: false}
    },
    { timestamps: true }
);

const Post = model<IPost>('Post', PostSchema);
export default Post;