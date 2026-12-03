/**
 * @fileOverview LoginInfoFormクラスを記述したファイルです。
 */
import { Form } from '../../../controller/Form.js';
/**
 * @class LoginInfoForm
 *
 * ユーザ情報フォーム。
 * <pre>
 * ログインしているユーザの情報を表示するフォームです。
 * </pre>
 * @extends Form
 */
export declare class LoginInfoForm extends Form {
    /**
     * ユーザ登録ページのURL。
     * 外部からのユーザー登録が有効な場合設定される。
     */
    userRegistPage: string | null | undefined;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * ログイン状態の更新.
     */
    update(): Promise<void>;
    /**
     * ログアウト処理.
     */
    logout(): Promise<void>;
    /**
     * ページの各エレメントとの対応付け.
     */
    attach(): void;
}
//# sourceMappingURL=LoginInfoForm.d.ts.map