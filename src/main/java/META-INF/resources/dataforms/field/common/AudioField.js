/**
 * @fileOverview {@link AudioField}クラスを記述したファイルです。
 */
'use strict';
import { StreamingField } from './StreamingField.js';
/**
 * @class AudioField
 * 音声ファイルアップロードフィールドクラス。
 * @extends StreamingField
 * @deprecated UploadFieldに移行してください。
 */
export class AudioField extends StreamingField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach() {
        super.attach();
    }
}
