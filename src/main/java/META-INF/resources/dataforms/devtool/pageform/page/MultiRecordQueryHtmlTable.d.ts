/**
 * @fileOverview {@link MultiRecordQueryHtmlTable}クラスを記述したファイルです。
 */
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
/**
 * @class MultiRecordQueryHtmlTable
 *
 * @extends EditableHtmlTable
 */
export declare class MultiRecordQueryHtmlTable extends EditableHtmlTable {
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
     * <pre>
     * 行中のボタンなどにイベント処理を登録します。
     * </pre>
     * @param rowid 設定する行のID('tableid[idx]'形式)。
     */
    onAddTr(rowid: string): void;
}
//# sourceMappingURL=MultiRecordQueryHtmlTable.d.ts.map