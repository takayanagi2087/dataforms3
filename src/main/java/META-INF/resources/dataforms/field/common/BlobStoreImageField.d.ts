/**
 * @fileOverview {@link BlobStoreImageField}クラスを記述したファイルです。
 */
import { ImageField } from './ImageField.js';
/**
 * @class BlobStoreImageField
 * BLOB保存画像ファイルアップロードフィールドクラス。
 * @extends FileObjectField
 * @deprecated UploadFieldに移行してください。
 */
export declare class BlobStoreImageField extends ImageField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
}
//# sourceMappingURL=BlobStoreImageField.d.ts.map