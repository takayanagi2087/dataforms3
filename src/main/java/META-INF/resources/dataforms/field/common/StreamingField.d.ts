/**
 * @fileOverview {@link StreamingField}クラスを記述したファイルです。
 */
import { FileField } from './FileField.js';
/**
 * @class StreamingField
 * ストリーミングファイルアップロードフィールドクラス。
 * @extends FileField
 * @deprecated UploadFieldに移行してください。
 */
export declare class StreamingField extends FileField {
    downloadUrl: string | null;
    downloadParameter: string | null;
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
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld: JQuery): void;
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile(): void;
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    protected addElements(comp: JQuery): void;
    /**
     * ストリーミングデータのプレーヤーを取得します。
     * @returns ストリーミングデータのプレーヤー。
     */
    getPlayer(): JQuery;
    /**
     * サーバ中のストリーミングデータの一時ファイルを削除します。
     */
    deleteTempFile(): Promise<void>;
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value: any): void;
}
//# sourceMappingURL=StreamingField.d.ts.map