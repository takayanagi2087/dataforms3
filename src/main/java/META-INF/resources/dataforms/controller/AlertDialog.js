/**
 * @fileOverview {@link AlertDialog}クラスを記述したファイルです。
 */
import { Dialog } from './Dialog.js';
/**
 * @class AlertDialog
 *
 * @extends Dialog
 */
export class AlertDialog extends Dialog {
    /**
     * メッセージ。
     */
    #message;
    set message(msg) {
        this.#message = msg;
    }
    /**
     * OKボタン押下時の処理。
     */
    #okFunc;
    set okFunc(okFunc) {
        this.#okFunc = okFunc;
    }
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
        this.#message = null;
        this.#okFunc = null;
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        this.get('alertOkButton').on("click", () => {
            this.close();
            if (this.#okFunc != null) {
                this.#okFunc.call(this);
            }
            return false;
        });
    }
    /**
     * ダイアログを表示します。
     * @param modal モーダル表示の場合true。
     * @param p 追加プロパティ。
     */
    show(modal, p) {
        if (this.#message != null) {
            this.get('alertMessage').html(this.#message);
            super.show(modal, p);
        }
        else {
            logger.error("this.message is null.");
        }
    }
}
