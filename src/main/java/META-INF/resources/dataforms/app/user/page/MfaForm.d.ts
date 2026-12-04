/**
 * @fileOverview MfaFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class MfaForm
 *
 * @extends Form
 */
export declare class MfaForm extends Form {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * リカバリーコード操作ボタンの状態設定。
     */
    private setRecoveryCodeButton;
    /**
     * リカバリコードのダウンロードを行います。
     */
    private downloadRecoveryCode;
    /**
     * リカバリーコードを生成します。
     */
    private createRecoveryCode;
    /**
     * リカバリーコードを削除します。
     */
    private removeRecoveryCode;
    /**
     * 多要素認証設定情報を取得します。
     */
    getMfaInfo(): Promise<void>;
    /**
     * TOTP QRコードの確認処理。
     * @return 確認を行う場合true。
     */
    private conformTotpQrUpdate;
    /**
     * TOTP QRコードの削除。
     */
    private removeTotpQr;
    /**
     * TOTP QRコードの生成。
     */
    private generateTotpQr;
    /**
     * 認証機の名前をチェックします。
     */
    private checkAuthenticatorName;
    /**
     * 認証機器削除を行います。
     * @param ev 削除ボタンイベント。
     */
    private deleteAuthenticator;
    /**
     * 各フィールドにデータを設定します。
     * <pre>
     * 新規モードの場合、削除ボタンを隠します。
     * </pre>
     * @param data フォームデータ.
     */
    setFormData(data: Record<string, unknown>): void;
    /**
     * 認証機器登録を行います。
     */
    private regist;
}
//# sourceMappingURL=MfaForm.d.ts.map