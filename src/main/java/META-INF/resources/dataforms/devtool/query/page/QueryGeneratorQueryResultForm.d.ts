/**
 * @fileOverview {@link QueryGeneratorQueryResultForm}クラスを記述したファイルです。
 */
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class QueryGeneratorQueryResultForm
 *
 * @extends QueryResultForm
 */
export declare class QueryGeneratorQueryResultForm extends QueryResultForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * SubQueryの生成を行います。
     * @param btn ボタン。
     */
    generateSubQuery(btn: JQuery<HTMLElement>): Promise<void>;
    /**
     * 問合せ結果にデフォルトイベント処理を設定します。
     */
    setQueryResultEventHandler(): void;
}
//# sourceMappingURL=QueryGeneratorQueryResultForm.d.ts.map