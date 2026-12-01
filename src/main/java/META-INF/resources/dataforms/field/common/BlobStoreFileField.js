/**
 * @fileOverview {@link BlobStoreFileField}クラスを記述したファイルです。
 */
'use strict';
import { FileObjectField } from './FileObjectField.js';
/**
 * @class BlobStoreFileField
 * ファイルアップロードフィールドクラス。
 * @extends FileObjectField
 * @deprecated UploadFieldに移行してください。
 */
export class BlobStoreFileField extends FileObjectField {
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
