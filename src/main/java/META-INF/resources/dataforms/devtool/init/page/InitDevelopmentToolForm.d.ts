/**
 * @fileOverview InitDevelopmentToolFormクラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class InitDevelopmentToolForm
 *
 * @extends EditForm
 */
export declare class InitDevelopmentToolForm extends EditForm {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * Webメソッドの呼び出しサンプル。
     *
     */
    /**
     * フォームのバリデーション。
     * <pre>
     * フォーム内のフィールド関連チェックを実装します。
     * </pre>
     */
    /**
     * 計算イベント処理を行います。
     * <pre>
     * 計算イベントフィールドが更新された場合、このメソッドが呼び出されます。
     * データ入力時の自動計算が必要な場合このメソッドをオーバーライドしてください。
     * </pre>
     * @param element イベントが発生した要素。初期表示の時等特定フィールドが要因でない場合はnullが設定されます。
     *
     */
    /**
     * 各フィールドにデータを設定します。
     * <pre>
     * 新規モードの場合、削除ボタンを隠します。
     * </pre>
     * @param data フォームデータ.
     *
     */
    /**
     * 編集モードにします。
     * <pre>
     * 各フィールドを編集可能状態にします。
     * </pre>
     */
    /**
     * 確認モードにします。
     * <pre>
     * 各フィールドを編集不可状態にします。
     * </pre>
     */
    /**
     * 確認ボタンのイベント処理を行います。
     * <pre>
     * 対応するFormのconfirmメソッドを呼び出し、問題なければ確認モードに遷移します。
     * ファイルアップロードフィールドはサーバーに送信されません。
     * </pre>
     */
    /**
     * 新規登録モードにします。
     * <pre>
     * 対応するEditFormのgetNewDataを呼び出し、初期データを取得します。
     * 各フィールドに取得データを設定し、編集モードにします。
     * </pre>
     */
    /**
     * 更新登録モードにします。
     * <pre>
     * 対応するEditFormのgetDataを呼び出し、編集対象データを取得します。
     * 各フィールドに取得データを設定し、編集モードにします。
     * </pre>
     */
    /**
     * データを参照登録します。
     * <pre>
     * 対応するEditFormのgetReferDataを呼び出し、参照対象データを取得します。
     * 各フィールドに取得データを設定し、編集モードにします。
     * </pre>
     *
     */
    /**
     * データを参照します。
     * <pre>
     * 対応するEditFormのgetDataを呼び出し、参照対象データを取得します。
     * 各フィールドに取得データを設定し、参照モードにします。
     * </pre>
     */
    /**
     * 保存ボタンのイベント処理を行います。
     * <pre>
     * 対応するFormのsaveメソッドを呼び出し、保存処理を行います。
     * ファイルアップロードフィールドもサーバーに送信されます。
     * </pre>
     */
    save(): Promise<void>;
    /**
     * 更新処理変更後の画面状態の遷移処理。
     */
    protected changeStateForAfterUpdate(): void;
}
//# sourceMappingURL=InitDevelopmentToolForm.d.ts.map