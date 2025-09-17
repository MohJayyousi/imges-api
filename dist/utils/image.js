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
exports.getFilename = exports.createThumb = exports.isImageInFull = exports.isImageInCache = void 0;
const getFilename = (filename, width, height) => {
    const name = filename.split('.')[0];
    const ext = filename.split('.')[1];
    return `${name}-${width}x${height}.${ext}`;
};
exports.getFilename = getFilename;
const isImageInCache = (filename) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Implement this function
    return false;
});
exports.isImageInCache = isImageInCache;
const isImageInFull = (filename) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Implement this function
    return true;
});
exports.isImageInFull = isImageInFull;
const createThumb = (filename, width, height) => __awaiter(void 0, void 0, void 0, function* () {
    // TODO: Implement this function
    return true;
});
exports.createThumb = createThumb;
