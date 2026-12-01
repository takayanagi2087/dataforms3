/**
 * @fileOverview {@link FileObjectField}クラスを記述したファイルです。
 */
'use strict';
import { FileField } from './FileField.js';
/**
 * @class FileObjectField
 * ファイルアップロードフィールドクラス。
 * @extends FileField
* @deprecated UploadFieldに移行してください。
 */
export class FileObjectField extends FileField {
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
