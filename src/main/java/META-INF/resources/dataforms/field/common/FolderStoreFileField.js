/**
 * @fileOverview {@link FolderStoreFileField}クラスを記述したファイルです。
 */
'use strict';
import { FileObjectField } from './FileObjectField.js';
/**
 * @class FolderStoreFileField
 * ファイルアップロードフィールドクラス。
 * @extends FileObjectField
 * @deprecated UploadFieldに移行してください。
 */
export class FolderStoreFileField extends FileObjectField {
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
