/**
 * @fileOverview {@link SelectFieldHtmlTable}クラスを記述したファイルです。
 */
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
/**
 * @class SelectFieldHtmlTable
 *
 * @extends HtmlTable
 */
export declare class SelectFieldHtmlTable extends EditableHtmlTable {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * テーブルにデータを設定します。
     * @param list テーブルデータ。
     *
     * <pre>
     * テーブルデータを設定し、レコードフィールドのチェックボックスにイベント処理を登録します。
     * </pre>
     */
    setTableData(list: Record<string, any>[] | null): void;
    /**
     * フィールド選択チェックボックスのイベント処理を行います。
     * @param ck チェック。
     */
    checkAll(ck: boolean): void;
}
//# sourceMappingURL=SelectFieldHtmlTable.d.ts.map