/**
 * @fileOverview UserRegistFormクラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class UserRegistForm
 *
 * 外部ユーザ登録フォーム。
 * @extends EditForm
 */
export class UserRegistForm extends EditForm {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        logger.log('config=' + JSON.stringify(this.config));
        if (this.config.loginIdIsMail) {
            this.get('loginId').parents('tr:first').hide();
            this.get('mailAddress').on("change", (ev) => {
                this.copyToLoginId($(ev.currentTarget));
            });
        }
        if (!this.config.mailCheck) {
            this.get('mailAddressCheck').parents('tr:first').hide();
        }
    }
    /**
     * メールアドレスをloginIdへコピーします。
     */
    copyToLoginId(txt) {
        this.setFieldValue('loginId', txt.val());
    }
}
