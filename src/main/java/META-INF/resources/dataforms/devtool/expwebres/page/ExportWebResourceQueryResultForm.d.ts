/**
 * @fileOverview ExportWebResourceQueryResultFormクラスを記述したファイルです。
 */
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class ExportWebResourceQueryResultForm
 *
 * @extends QueryResultForm
 */
export declare class ExportWebResourceQueryResultForm extends QueryResultForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 各フィールドのバリデーションを行います。
     * @returns バリデーション結果。
     */
    validateFields(): any[];
    /**
     * エクスポートされていないファイルを選択します。
     */
    private selectedNotExportedFile;
    /**
     * Webリソースをエクスポートします。
     */
    private exportWebRes;
    /**
     * 全選択チェックボックスのイベント処理を行います。
     * @param ck チェックボックスのjQueryオブジェクト。
     *
     */
    private selAll;
}
//# sourceMappingURL=ExportWebResourceQueryResultForm.d.ts.map