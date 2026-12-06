/**
 * @fileOverview {@link TableFieldHtmlTable}クラスを記述したファイルです。
 */
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
interface FieldSelectOption {
    value: string;
    name: string;
    fieldType: string;
    fieldClassName: string;
    tableClassName: string;
}
/**
 * @class TableFieldHtmlTable
 *
 * @extends HtmlTable
 */
export declare class TableFieldHtmlTable extends HtmlTable {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * フィールド選択チェックボックスのイベント処理を行います。
     * @param ck チェック。
     */
    checkAll(ck: boolean): void;
    /**
     * 選択肢として追加するか銅貨を判定します。
     * @param data テーブルフィールドリストの行。
     * @param fclass 関数フィールドクラス。
     * @return 追加対象の場合true。
     */
    private addCheck;
    /**
     * フィールドの選択選択肢リストを作成します。
     * @param fclass 関数フィールドクラス。
     * @return 選択肢リスト。
     */
    getFieldSelectOption(fclass: string | null): FieldSelectOption[];
    /**
     * テーブル参照IDからテーブルフィールド情報を取得します。
     * @param refId 参照フィールドID。
     * @return テーブルフィールド情報。
     */
    getTableFieldInfo(refId: string): Record<string, any> | null;
}
export {};
//# sourceMappingURL=TableFieldHtmlTable.d.ts.map