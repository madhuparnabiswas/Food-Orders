export declare function convertArrayToAsyncIterable<T>(values: T[]): AsyncIterable<T>;
export declare function convertArrayToReadableStream<T>(values: T[]): ReadableStream<T>;
export declare function convertAsyncIterableToArray<T>(iterable: AsyncIterable<T>): Promise<T[]>;
export declare function convertReadableStreamToArray<T>(stream: ReadableStream<T>): Promise<T[]>;
export declare function convertResponseStreamToArray(response: Response): Promise<string[]>;
export declare function isNodeVersion(version: number): boolean;
export declare function isNodeVersionAtLeast(major: number, minor?: number, patch?: number): boolean;
export declare function mockId({ prefix }?: {
  prefix?: string;
}): () => string;
//# sourceMappingURL=index.d.ts.map