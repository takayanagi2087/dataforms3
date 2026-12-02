/**
 * @fileOverview {@link EditForm}クラスを記述したファイルです。
 */
import { Form } from './Form.js';
/**
 * @class EditForm
 *
 * データ編集フォーム。
 * <pre>
 * データ編集を行うフォームです。
 * </pre>
 * @extends Form
 *
 * @prop mode "edit"(フォームが編集可能な状態)または"confirm"(フォーム全体が編集不可の状態)の値を取ります。
 * @prop saveMode "new"(新規データの入力中)または"update"(既存データの編集中)の値を取ります。
 */
export declare class EditForm extends Form {
    singleRecord: boolean;
    pkFieldId: string | null;
    pkFieldIdList: Array<string> | null;
    mode: 'edit' | 'confirm';
    saveMode: 'new' | 'update';
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 以下のボタンが存在した場合、イベント処理を登録します。
     * #confirmButton ... 「確認」ボタンの処理.
     * #saveButton ... 「保存」ボタンの処理.
     * #resetButton ... 「リセット」ボタンの処理.
     * #deleteButton ... 「削除」ボタンの処理.
     * #backButton ... 「戻る」ボタンの処理.
     * </pre>
     */
    attach(): void;
    /**
     * queryForm, queryResultFormが存在しない(EditFormのみ)ページ場合の初期化処理。
     * <pre>
     * 1レコード編集モードの場合
     * 		デフォルトは新規登録
     * 		QueryStringでPKを指定した場合は対象データを編集
     * 複数レコードの場合は全レコードの編集
     * </pre>
     */
    initWithoutQuery(): void;
    /**
     * 戻るボタンのイベント処理を行います。
     */
    back(): void;
    /**
     * 更新モードの時にPKをロックします。
     */
    private lockPkFields;
    /**
     * 編集モードにします。
     * <pre>
     * 各フィールドを編集可能状態にします。
     * </pre>
     */
    toEditMode(): void;
    /**
     * 確認モードにします。
     * <pre>
     * 各フィールドを編集不可状態にします。
     * </pre>
     */
    toConfirmMode(): void;
    /**
     * 確認ボタンのイベント処理を行います。
     * <pre>
     * 対応するFormのconfirmメソッドを呼び出し、問題なければ確認モードに遷移します。
     * ファイルアップロードフィールドはサーバーに送信されません。
     * </pre>
     */
    confirm(): Promise<void>;
    /**
     * 新規登録モードにします。
     * <pre>
     * 対応するEditFormのgetNewDataを呼び出し、初期データを取得します。
     * 各フィールドに取得データを設定し、編集モードにします。
     * </pre>
     */
    newData(): Promise<void>;
    /**
     * 更新登録モードにします。
     * <pre>
     * 対応するEditFormのgetDataを呼び出し、編集対象データを取得します。
     * 各フィールドに取得データを設定し、編集モードにします。
     * </pre>
     */
    updateData(): Promise<void>;
    /**
     * データを参照登録します。
     * <pre>
     * 対応するEditFormのgetReferDataを呼び出し、参照対象データを取得します。
     * 各フィールドに取得データを設定し、編集モードにします。
     * </pre>
     */
    referData(): Promise<void>;
    /**
     * データを参照します。
     * <pre>
     * 対応するEditFormのgetDataを呼び出し、参照対象データを取得します。
     * 各フィールドに取得データを設定し、参照モードにします。
     * </pre>
     */
    viewData(): Promise<void>;
    /**
     * 各フィールドにデータを設定します。
     * <pre>
     * 新規モードの場合、削除ボタンを隠します。
     * </pre>
     * @param data フォームデータ.
     */
    setFormData(data: Record<string, unknown>): void;
    /**
     * 保存や削除後の画面状態遷移を行います。
     */
    protected changeStateForAfterUpdate(): void;
    /**
     * 保存ボタンのイベント処理を行います。
     * <pre>
     * 対応するFormのsaveメソッドを呼び出し、保存処理を行います。
     * ファイルアップロードフィールドもサーバーに送信されます。
     * </pre>
     */
    save(): Promise<void>;
    /**
     * 保存ボタンのイベント処理を行います。
     * <pre>
     * 対応するEditFormのdeleteメソッドを呼び出し、保存処理を行います。
     * </pre>
     */
    del(): Promise<void>;
}
//# sourceMappingURL=EditForm.d.ts.map