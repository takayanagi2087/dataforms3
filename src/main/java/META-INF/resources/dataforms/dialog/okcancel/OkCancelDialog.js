/**
 * @fileOverview {@link OkCancelDialog} クラスを記述したファイルです。
 */
import { Dialog } from '../../controller/Dialog.js';
/**
 * @class OkCancelDialog
 *
 * @extends Dialog
 */
export class OkCancelDialog extends Dialog {
    /**
     * 結果通知メソッド。
     */
    #resolv = null;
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
        logger.info('OkCancelDialog.attach()');
    }
    /**
     * OkCancelFormのインスタンスを取得します。
     * @return OkCancelFormのインスタンス。
     */
    getOkCancelForm() {
        const formId = Object.keys(this.formMap)[0] ?? '';
        logger.log('form = ' + formId);
        const frm = this.getComponent(formId);
        return frm;
    }
    /**
     * フォームの初期化処理を行います。
     * @param p フォームデータ。
     * <pre>
     * p.formDataの内容をフォームに設定します。
     * </pre>
     */
    setFormData(p) {
        const frm = this.getOkCancelForm();
        logger.log('initForm data = ', p);
        frm.setFormData(p.formData);
    }
    /**
     * モーダル表示処理。
     * @param p パラメータ。
     * @return 入力結果。
     */
    async doModal(p) {
        // フォームの処理結果を返すためのpromiseを作成。
        const ret = new Promise((resolv) => {
            this.#resolv = resolv;
        });
        this.setFormData(p);
        this.showModal(p);
        return ret;
    }
    /**
     * フォームの結果を取得します。
     * @return フォームの処理結果。
     */
    getFormData() {
        const frm = this.getOkCancelForm();
        if (frm.ok) {
            return frm.getFormData();
        }
        else {
            return null;
        }
    }
    /**
     * ダイアログクローズ前の処理。
     * @param ev イベント情報。
     * @param ui オブジェクト。
     */
    beforeClose(ev, ui) {
        super.beforeClose(ev, ui);
        // フォームの処理結果を返します。
        const ret = this.getFormData();
        this.#resolv?.(ret);
    }
}
