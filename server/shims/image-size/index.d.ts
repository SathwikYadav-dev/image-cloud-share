interface ImageSizeResult {
  width: number;
  height: number;
  type: string;
  orientation?: number;
}

declare function imageSize(input: string | Buffer): ImageSizeResult;
declare namespace imageSize {
  function disableTypes(): void;
  const types: string[];
}

export = imageSize;
