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
     * 行追加時に呼び出されるメソッドです。
     *
     * @param rowid 設定する行のID('tableid[idx]'形式)。
     */
    onAddTr(rowid: string): void;
}
//# sourceMappingURL=FieldListHtmlTable.d.ts.map