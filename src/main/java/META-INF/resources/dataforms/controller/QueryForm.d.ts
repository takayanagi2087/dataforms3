/**
 * @fileOverview {@link QueryForm}クラスを記述したファイルです。
 */
import { Form } from './Form.js';
/**
 * @class QueryForm
 *
 * 問い合わせフォームクラス。
 * <pre>
 * 問い合わせの条件を入力するためのフォームです。
 * </pre>
 * @extends Form
 */
export declare class QueryForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 以下のボタンが存在した場合、イベント処理を登録します。
     * #queryButton ... 「検索」ボタンの処理.
     * #resetButton ... 「リセット」ボタンの処理.
     * </pre>
     */
    attach(): void;
    /**
     * 問合せを行います。
     */
    query(): Promise<void>;
    /**
     * 問い合わせ結果フォームに入力された検索条件を設定し、検索を行い結果を表示します。
     */
    showQueryResultForm(): void;
    /**
     * 編集フォームに入力された検索条件を設定し、対象データを編集します。
     */
    showEditForm(): void;
    /**
     * 問合せ結果をエクスポートします。
     */
    exportData(): Promise<void>;
    /**
     * QueryResultFormのソート順を取得します。
     */
    getSortOrder(): string | null;
}
//# sourceMappingURL=QueryForm.d.ts.map