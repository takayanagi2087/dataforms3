/**
 * @fileOverview {@link FileField}クラスを記述したファイルです。
 */
import { ValidationError } from '../../validator/ValidationError.js';
import { Field } from '../base/Field.js';
export type FileFieldValue = {
    fileName: string;
    size: string | number;
    downloadParameter: string;
};
/**
 * @class FileReceiver
 * ファイルDrag&Drop受付領域。
 * @extends Field
 */
export declare class FileReceiver {
    private fileField;
    /**
     * コンストラクタ。
     * @param fileField ファイルフィールド。
     */
    constructor(fileField: FileField);
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * ファイルのドロップイベントの設定を行います。
     * </pre>
     */
    attach(): void;
    /**
     * ファイルを設定します。
     * @param files ファイルリスト。
     */
    setFile(files: FileList): void;
}
/**
 * @class FileField
 * ファイルフィールドクラス。
 * <pre>
 * 各種ファイルフィールドの基底クラスです。
 * </pre>
 * @extends Field
 * @deprecated UploadFieldに移行してください。
 */
export declare class FileField extends Field<any, FileFieldValue | null> {
    enableFileReceiver: boolean;
    additionalHtmlText: string | null;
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
    selectFile(fld: JQuery | null): void;
    /**
     * 削除チェックボックスの処理を行います。
     */
    delFile(): void;
    /**
     * 削除チェックボックスを表示します。
     */
    protected showDelCheckbox(): void;
    /**
     * 削除チェックボックスを隠します。
     */
    protected hideDelCheckbox(): void;
    /**
     * ファイルフィールドに付随する各種コンポーネントを配置します。
     * @param comp ファイルフィールド。
     */
    protected addElements(comp: JQuery): void;
    /**
     * 値を設定します。
     *
     * @param value 値。
     */
    setValue(value: FileFieldValue | null): void;
    /**
     * 値を取得します。
     * 戻り値は<FileFieldValue | null>にすべきだか、互換性維持のためanyに設定。
     * FileField系のクラスは非推奨UploadFieldの利用を推奨。
     * @return 値。
     */
    getValue(): any;
    /**
     * フィールドの検証を行ないます。
     * <pre>
     * 各フィールドのバリデータを呼び出します。
     * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
     * </pre>
     * @returns 検証結果。問題が発生しなければnullを返します。
     */
    validate(): ValidationError | null;
}
//# sourceMappingURL=FileField.d.ts.map