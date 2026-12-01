/**
 * @fileOverview {@link MultiFileUploadField}クラスを記述したファイルです。
 */
'use strict';
import { FileObjectField } from './FileObjectField.js';
/**
 * @class MultiFileUploadField
 * ファイルアップロードフィールドクラス。
 * @extends FileField
 * @deprecated UploadFieldに移行してください。
 */
export class MultiFileUploadField extends FileObjectField {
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
