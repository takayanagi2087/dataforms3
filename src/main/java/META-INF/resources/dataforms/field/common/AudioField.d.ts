/**
 * @fileOverview {@link AudioField}クラスを記述したファイルです。
 */
import { StreamingField } from './StreamingField.js';
/**
 * @class AudioField
 * 音声ファイルアップロードフィールドクラス。
 * @extends StreamingField
 * @deprecated UploadFieldに移行してください。
 */
export declare class AudioField extends StreamingField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 削除チェックボックス、ダウンロードリンクなどの設定を行います。
     * </pre>
     */
    attach(): void;
}
//# sourceMappingURL=AudioField.d.ts.map