/**
 * @fileOverview {@link FolderStoreImageField}クラスを記述したファイルです。
 */
'use strict';
import { ImageField } from './ImageField.js';
/**
 * @class FolderStoreImageField
 * ファイルアップロードフィールドクラス。
 * @extends ImageField
 * @deprecated UploadFieldに移行してください。
 *
 */
export class FolderStoreImageField extends ImageField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
}
