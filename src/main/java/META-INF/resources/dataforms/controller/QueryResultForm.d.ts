/**
 * @fileOverview {@link QueryResultForm}クラスを記述したファイルです。
 */
import { Form } from './Form.js';
declare global {
    /**
     * 問い合わせ結果情報。
     */
    export type QueryResultData = {
        /**
         * ヒット件数。
         */
        hitCount: number;
        /**
         * ページ数。
         */
        linesPerPage: number;
        /**
         * 検索結果データ。
         */
        queryResult: Array<Record<string, unknown>>;
        /**
         * オプションデータ。
         */
        [key: string]: unknown;
    };
}
/**
 * @class QueryResultForm
 *
 * 問い合わせ結果フォームクラス。
 *  * <pre>
 * 問い合わせ結果を表示するフォームです。
 * </pre>
 * @extends Form
 */
export declare class QueryResultForm extends Form {
    #private;
    /**
     * 主キーフィールドリスト。
     */
    pkFieldList: Array<string>;
    queryResult: QueryResultData | null;
    condition: string;
    selectedQueryString: string;
    /**
     * HTMLエレメントへの対応付けを行います。
     * <pre>
     * 以下のコンポーネントが存在した場合、イベント処理を登録します。
     * #linesPerPage ... 1ページの行数指定。
     * #pageNo ... ページ番号指定。
     * #topPageButton ... 先頭ページボタン。
     * #bottomPageButton ... 末尾ページボタン。
     * #prevPageButton ... 前ページボタン。
     * #nextPageButton ... 次ページボタン。
     * </pre>
     */
    attach(): void;
    /**
     * 先頭ページに遷移します。
     */
    topPage(): void;
    /**
     * 末尾ページに遷移します。
     */
    bottomPage(): void;
    /**
     * 前ページに遷移します。
     */
    prevPage(): void;
    /**
     * 次ページに遷移します。
     */
    nextPage(): void;
    /**
     * ページの更新を行います。
     */
    changePage(): Promise<void>;
    /**
     * 選択データを更新します。
     */
    updateData(): void;
    /**
     * 選択データをコピーした新規データを登録します。
     */
    referData(): void;
    /**
     * 選択データの表示します。
     */
    viewData(): void;
    /**
     * 選択データの削除を行います。
     */
    deleteData(): Promise<void>;
    /**
     * ページ関連情報を設定します。
     * @param queryResult 問い合わせ結果。
     */
    setPagerInfo(queryResult: QueryResultData): void;
    /**
     * ページ関連情報を制御します。
     */
    protected controlPager(): void;
    get selectedIndex(): number | null;
    get selectedData(): Record<string, unknown> | null;
    /**
     * 各種操作をするためのキーを設定します。
     * <pre>
     * 更新等のイベント処理時に更新対象のキー情報を適切に設定する処理です。
     * </pre>
     * @param comp イベントの発生したコンポーネント。
     * @return 基本的にtrueを返す。
     */
    protected setSelectedKey(comp: JQuery): boolean;
    /**
     * 選択データを設定します。
     * @param comp イベントの発生したコンポーネント。
     *
     */
    /**
     * Viewボタン押下時の処理。
     * @param ev イベント情報。
     */
    onViewButton(ev: JQuery.ClickEvent): void;
    /**
     * Updateボタン押下時の処理。
     * @param ev イベント情報。
     */
    onUpdateButton(ev: JQuery.ClickEvent): void;
    /**
     * 参照登録ボタン押下時の処理。
     * @param ev イベント情報。
     */
    onReferButton(ev: JQuery.ClickEvent): void;
    /**
     * 削除ボタン押下時の処理。
     * @param ev イベント情報。
     */
    onDeleteButton(ev: JQuery.ClickEvent): void;
    /**
     * 問合せ結果にデフォルトイベント処理を設定します。
     */
    protected setQueryResultEventHandler(): void;
    /**
     * 問い合わせ結果を表示します。
     * <pre>
     * 各結果行に以下のボタンが存在した場合、それぞれのイベント処理を登録します。
     * [id$='\.viewButton'] ... 表示ボタン。
     * [id$='\.updateButton'] ... 更新ボタン。
     * [id$='\.referButton'] ... 参照登録ボタン。
     * [id$='\.deleteButton'] ... 削除ボタン。
     *
     * </pre>
     * @param queryResult 問い合わせ結果。
     */
    setQueryResult(queryResult: QueryResultData): void;
}
//# sourceMappingURL=QueryResultForm.d.ts.map