export type Id = number;
export type Float = number;

export interface IUserModel {
    id: Id,
    name: String,
    img: String,
    wallet_address: String,
    created_at: Date,
}

export interface IRefferModel {
    from?: Id,
    to: Id,
    created_at: Date,
}

export interface IWalletModel {
    id: Id,
    balance: Float,
    points: Float,
    user_id: Id,
    created_at: Date,
}

export enum TransactionType {
    /// account create | reffed user's levelup (1, 2 hand earn)
    Reffer,

    LevelUp,
    CollectPoint,
}

export interface ITransactionModel {
    id: Id,
    ty: TransactionType,
    from: Id,
    to: Id,
    ammount: Float,
    created_at: Date,
}

export enum TaskType {
    WatchVideo,
    FollowUser,
    Subscribe,
    SharePost,
}

export interface ITaskModel {
    id: Id,
    ty: TaskType,
    name: String,
    href: String,
    point: Float,
    created_at: Date,
}

export interface ICompletedTaskModel {
    id: Id,
    task_id: Id,
    user_id: Id,
    created_at: Date,
}

// automatic delete after two hours, and then send the points.
export interface IMiningModel {
    id: Id,
    user_id: Id,
    created_at: Date,
}