"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const image_1 = require("../utils/image");
describe('Image processing functions', () => {
    it('should return the correct filename', () => {
        const filename = (0, image_1.getFilename)('test.jpg', 200, 200);
        expect(filename).toBe('test-200x200.jpg');
    });
    it('should return true if the image is in the cache', () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, image_1.isImageInCache)('test-200x200.jpg');
        expect(result).toBe(false);
    }));
    it('should return true if the image is in the full folder', () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, image_1.isImageInFull)('test.jpg');
        expect(result).toBe(true);
    }));
    it('should create a thumb', () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, image_1.createThumb)('test.jpg', 200, 200);
        expect(result).toBe(true);
    }));
});
