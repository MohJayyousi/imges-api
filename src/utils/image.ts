import sharp from 'sharp';

const getFilename = (filename: string, width: number, height: number) => {
  const name = filename.split('.')[0];
  const ext = filename.split('.')[1];
  return `${name}-${width}x${height}.${ext}`;
};

const isImageInCache = async (filename: string): Promise<boolean> => {
  // TODO: Implement this function
  return false;
};

const isImageInFull = async (filename: string): Promise<boolean> => {
  // TODO: Implement this function
  return true;
};

const createThumb = async (
  filename: string,
  width: number,
  height: number
): Promise<boolean> => {
  // TODO: Implement this function
  return true;
};

export { isImageInCache, isImageInFull, createThumb, getFilename };
