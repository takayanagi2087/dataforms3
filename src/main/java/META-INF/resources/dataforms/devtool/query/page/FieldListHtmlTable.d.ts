/**
 * @fileOverview {@link FieldListHtmlTable}クラスを記述したファイルです。
 */
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
/**
 * @class FieldListHtmlTable
 *
 * @extends EditableHtmlTable
 */
export declare class FieldListHtmlTable extends EditableHtmlTable {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * データの設定状況に応じたフィールド制御を行います。
     * @param data テーブルデータ。
     */
    setTableData(data: Record<string, any>[] | null): void;
    onAddTr(rowid: string): void;
}
//# sourceMappingURL=FieldListHtmlTable.d.ts.map