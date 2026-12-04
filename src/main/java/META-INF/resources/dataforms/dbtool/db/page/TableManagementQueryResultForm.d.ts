/**
 *
 * @fileOverview TableManagementQueryResultFormクラスを記述したファイルです。
 */
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class TableManagementQueryResultForm
 * テーブル問い合わせ結果フォーム。
 * <pre>
 * テーブル管理の問い合わせ結果を表示するフォームです。
 * </pre>
 * @extends QueryResultForm
 */
export declare class TableManagementQueryResultForm extends QueryResultForm {
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 複数のバックアップテーブルを削除します。
     */
    private dropBackupTables;
    /**
     * バックアップテーブルがありチェックされているテーブルの一覧を取得します。。
     * @return バックアップテーブルがありチェックされているテーブルの一覧。
     */
    private getCheckedBackupTable;
    /**
     * ボタンのenable/disable制御を行います。
     */
    private controlButton;
    /**
     * 結果テーブルへイベントハンドラを設定します。
     * @param queryResult 検索結果。
     */
    setTableEventHandler(): void;
    /**
     * 問い合わせフォームを表示します。
     */
    private showQueryForm;
    /**
     * 問い合わせの結果を設定します。
     * <pre>
     * 問い合わせ結果をHTMLテーブルに設定されたソート順に従ってソートしてから設定します。
     * </pre>
     * @param result 問い合わせ結果。
     */
    setQueryResult(result: any): void;
    /**
     * 問い合わせ結果を表示します。
     * @param result 問い合わせ結果。
     */
    setFormData(result: any): void;
    /**
     * バックアップテーブルを削除します。
     * @param ev イベント情報。
     */
    private dropBackupTable;
    /**
     * テーブル情報ダイアログを表示します。
     * @param result テーブル情報。
     *
     */
    private showTableInfo;
    /**
     * 検索結果リストのテーブル情報を更新します。
     * @param result テーブル情報。
     */
    updateTableInfo(result: any): void;
    /**
     * 検索結果リストのテーブル情報を更新します。
     * @param result テーブル情報の配列。
     */
    private updateTableInfoList;
    /**
     * Importを実行します。
     * @param path インポートデータのパス。
     */
    importTableData(path: string): Promise<void>;
}
//# sourceMappingURL=TableManagementQueryResultForm.d.ts.map