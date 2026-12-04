/**
 * @fileOverview QueryExecutorQueryResultFormクラスを記述したファイルです。
 */
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class QueryExecutorQueryResultForm
 *
 * @extends QueryResultForm
 */
export declare class QueryExecutorQueryResultForm extends QueryResultForm {
    private headerHtml;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 問い合わせ結果を設定します。
     * @param queryResult 問い合わせ結果。
     */
    setQueryResult(queryResult: any): void;
}
//# sourceMappingURL=QueryExecutorQueryResultForm.d.ts.map