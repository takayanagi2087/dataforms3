/**
 * @fileOverview UserRegistFormクラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * ユーザ登録フォーム設定情報。
 */
type UserRegistPageConfig = {
    /**
     * メールアドレスをログインIDとする。
     */
    loginIdIsMail: boolean;
    /**
     * メールアドレスのチェックを行う。
     */
    mailCheck: boolean;
    /**
     * ユーザ有効化ページのURLをメールする。
     */
    sendUserEnableMail: boolean;
};
/**
 * @class UserRegistForm
 *
 * 外部ユーザ登録フォーム。
 * @extends EditForm
 */
export declare class UserRegistForm extends EditForm {
    /**
     * 設定情報
     * */
    config: UserRegistPageConfig;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * メールアドレスをloginIdへコピーします。
     */
    copyToLoginId(txt: JQuery): void;
}
export {};
//# sourceMappingURL=UserRegistForm.d.ts.map