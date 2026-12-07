/**
 * @fileOverview {@link WebResourceQueryResultForm}クラスを記述したファイルです。
 */
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
interface WebResourceQueryResultRow {
    className: string;
    webReourcePath: string;
    webComponentType: string;
    htmlStatus: string;
    javascriptStatus: string;
    javascriptClass: string;
}
interface WebResourceQueryResultData {
    queryResult: WebResourceQueryResultRow[] | null;
    [key: string]: unknown;
}
/**
 * @class WebResourceQueryResultForm
 * Webリソース検索フォームクラス。
 * <pre>
 * 指定されたページ中のWebコンポーネントを検索するためのフォームです。
 * </pre>
 * @extends QueryResultForm
 */
export declare class WebResourceQueryResultForm extends QueryResultForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントフォームとの対応付けを行います。
     *
     */
    attach(): void;
    /**
     * 問い合わせ結果を表示します。
     * @param result 問い合わせ結果。
     */
    setFormData(result: WebResourceQueryResultData): void;
}
export {};
//# sourceMappingURL=WebResourceQueryResultForm.d.ts.map