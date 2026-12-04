/**
 * @fileOverview {@link VideoField}クラスを記述したファイルです。
 */
import { StreamingField } from './StreamingField.js';
/**
 * @class VideoField
 * 動画ファイルアップロードフィールドクラス。
 * @extends StreamingField
 * @deprecated UploadFieldに移行してください。
 */
export declare class VideoField extends StreamingField {
    playerWidth: number;
    playerHeight: number;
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
//# sourceMappingURL=VideoField.d.ts.map