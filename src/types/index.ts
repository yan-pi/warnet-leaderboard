export interface Tip {
  readonly hash: string;
  readonly status: string;
  readonly height: number;
}

export interface WarnetNode {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly implementation: string;
  readonly tips: ReadonlyArray<Tip>;
  readonly last_changed_timestamp: number;
  readonly version: string;
  readonly reachable: boolean;
}

export interface HeaderInfo {
  readonly id: number;
  readonly prev_id: number;
  readonly height: number;
  readonly hash: string;
  readonly version: number;
  readonly prev_blockhash: string;
  readonly merkle_root: string;
  readonly time: number;
  readonly bits: number;
  readonly difficulty_int: number;
  readonly nonce: number;
  readonly miner: string;
}

export interface ApiResponse {
  readonly data: {
    readonly header_infos: ReadonlyArray<HeaderInfo>;
    readonly nodes: ReadonlyArray<WarnetNode>;
    readonly latestTipHeight: number;
  };
  readonly message: string;
}

export interface Team {
  readonly name: string;
  readonly nodes: ReadonlyArray<WarnetNode>;
  readonly reachableCount: number;
  readonly unreachableCount: number;
  readonly maxHeight: number;
}
