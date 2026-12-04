/**
 * @fileOverview QueryExecutorQueryFormクラスを記述したファイルです。
 */
import { QueryForm } from '../../../controller/QueryForm.js';
/**
 * @class QueryExecutorQueryForm
 *
 * @extends QueryForm
 */
export declare class QueryExecutorQueryForm extends QueryForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * Queryクラスに対応するSQLを取得します。
     */
    getSql(): Promise<void>;
}
//# sourceMappingURL=QueryExecutorQueryForm.d.ts.map