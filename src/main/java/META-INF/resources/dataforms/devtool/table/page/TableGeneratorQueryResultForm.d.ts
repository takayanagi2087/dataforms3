/**
 * @fileOverview {@link TableGeneratorQueryResultForm}クラスを記述したファイルです。
 */
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
interface QueryResultRow {
    statusVal: string;
    differenceVal: string;
    rowNo?: number;
}
interface TableGeneratorResult {
    queryResult?: QueryResultRow[];
    [key: string]: unknown;
}
/**
 * @class TableGeneratorQueryResultForm
 *
 * @extends QueryResultForm
 */
export declare class TableGeneratorQueryResultForm extends QueryResultForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 問い合わせ結果を表示します。
     * @param result 問い合わせ結果。
     */
    setFormData(result: TableGeneratorResult): void;
    /**
     * テーブル定義書を印刷します。
     */
    print(): void;
}
export {};
//# sourceMappingURL=TableGeneratorQueryResultForm.d.ts.map