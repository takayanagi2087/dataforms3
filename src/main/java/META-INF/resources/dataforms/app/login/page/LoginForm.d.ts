/**
 * @fileOverview {@link LoginForm}クラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class LoginForm
 * ログインフォームクラス。
 * <pre>
 * ユーザIDとパスワードを入力しログイン処理を行います。
 * </pre>
 * @extends Form
 */
export declare class LoginForm extends Form {
    #private;
    passwordResetMailPage: string | null;
    autoLogin: boolean;
    /**
     * 最終ログイン情報のローカルストレージキー。
     */
    static get LAST_LOGIN_INFO(): string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * パスワード認証を行います。
     */
    private passwordAuth;
    /**
     * パスキー認証を行います。
     */
    private passKeyAuth;
    /**
     * ログインを行います。
     */
    private login;
    /**
     * 最後のログイン情報を保存します。
     */
    private saveLastLoginInfo;
    /**
     * 最後のログイン情報を取得します。
     */
    private loadLastLoginInfo;
    /**
     * パスキーの一覧を取得します。
     */
    private getPasskeyList;
    /**
     * ラジオボタンの表示設定を行います。
     * @param idx インデックス。
     * @param visible 表示フラグ。
     */
    private setRadioVisible;
    /**
     * 認証方法のラジオボタンの設定を行います。
     * @param opt 認証オプション。
     */
    private setAuthMethodRadio;
    /**
     * 認証方法指定モードに移行。
     * @param opt 選択できる認証オプション。
     */
    private toAuthMethodMode;
    /**
     * LoginIdの変更モードに移行する。
     */
    private toLoginIdMode;
    /**
     * 認証オプションを取得する。
     */
    private getAuthOption;
    /**
     * 認証メソッドの変更処理。
     */
    private changeAuthMethod;
    /**
     * エンターキー押下時の動作。
     */
    private onEnter;
    /**
     * リカバリーコードモードを有効にする。
     */
    private enableRecoveryCode;
    /**
     * LoginIdを確認します。
     * @return 正常の場合true。
     */
    private validateLoginId;
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * 以下のイベント処理を登録します。
     * #loginButton ... ログイン処理。
     * </pre>
     */
    attach(): void;
}
//# sourceMappingURL=LoginForm.d.ts.map