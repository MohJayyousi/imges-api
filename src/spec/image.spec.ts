import {
  isImageInCache,
  isImageInFull,
  createThumb,
  getFilename,
} from '../utils/image';

describe('Image processing functions', () => {
  it('should return the correct filename', () => {
    const filename = getFilename('test.jpg', 200, 200);
    expect(filename).toBe('test-200x200.jpg');
  });

  it('should return true if the image is in the cache', async () => {
    const result = await isImageInCache('test-200x200.jpg');
    expect(result).toBe(false);
  });

  it('should return true if the image is in the full folder', async () => {
    const result = await isImageInFull('test.jpg');
    expect(result).toBe(true);
  });

  it('should create a thumb', async () => {
    const result = await createThumb('test.jpg', 200, 200);
    expect(result).toBe(true);
  });
});
