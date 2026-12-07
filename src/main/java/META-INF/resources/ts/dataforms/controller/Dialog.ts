/**
 * @fileOverview {@link Dialog}クラスを記述したファイルです。
 */

import { DataForms } from './DataForms.js';


/**
 * 対アログオプション。
 */
type DialogOptions = Record<string, unknown> & {
	/**
	 * モーダル。
	 */
	modal: boolean;
	/**
	 * タイトル。
	 */
	title: string;
	/**
	 * 幅。
	 */
	width: number | string;
	/**
	 * 高さ。
	 */
	height: number | string;
	/**
	 * サイズ変更可能。
	 */
	resizable: boolean;
	/**
	 * クローズ前の処理。
	 */
	beforeClose: (ev: JQuery.Event, ui: unknown) => void;
};


/**
 * @class Dialog
 *
 * ダイアログクラス。
 * <pre>
 * DataFormsのサブクラスのDialogクラスです。
 * ダイアログはjquery-uiのdialogで実装しています。
 * </pre>
 * @extends DataForms
 */
export class Dialog extends DataForms {
	/**
	 * ダイアログタイトル。
	 */
	declare title: string;
	/**
	 * ダイアログのhtmlテキスト。
	 */
	declare additionalHtmlText: string | null;
	/**
	 * htmlパス。
	 */
	public htmlPath: string | null;
	/**
	 * 幅。
	 */
	public width: number | string;
	/**
	 * 高さ。
	 */
	public height: number | string;
	/** 
	 * リサイズ可能フラグ。
	　*/
	public resizable: boolean;
	
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.width = 'auto';
		this.height = 'auto';
		this.resizable = true;
		this.htmlPath = null;
	}

	/**
	 * Dialogから派生したクラスかどうかを判定します。
	 * @return Dialogから派生したクラスの場合true。
	 */
	public override isDialog(): boolean {
		return true;
	}

	/**
	 * 初期化処理を行います。
	 * <pre>
	 * </pre>
	 */
	public override init(): void {
		super.init();
		let dlgdiv = $('body').find(this.convertSelector('#' + this.selectorEscape(this.id)));
		if (dlgdiv.length == 0) {
			const htmlstr = this.additionalHtmlText;
			dlgdiv = $('body').append(
				'<div ' +
				this.getIdAttribute() +
				"='" +
				this.id +
				"' class='" +
				this.id +
				"' style='display:none;'>" +
				htmlstr +
				'</div>'
			);
		}
		// ダイアログ中のFormの初期化.
		this.initForm(this.formMap);
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 * <pre>
	 * #closeButtonのイベント処理を登録します。
	 * </pre>
	 */
	public override attach(): void {
		super.attach();
		this.get('closeButton')!.on("click", () => {
			this.close();
			return false;
		});
	}

	/**
	 * ダイアログクローズ前の処理。
	 * @param ev イベント情報。
	 * @param ui オブジェクト。
	 */
	protected beforeClose(ev: JQuery.Event, ui: unknown): void {
		logger.log('ev=', ev);
		logger.log('ui=', ui);
	}

	/**
	 * ダイアログを表示します。
	 * @param modal モーダル表示の場合true。
	 * @param p 追加プロパティ。
	 */
	public show(modal: boolean, p?: Record<string, unknown>): void {
		this.toQueryMode();
		const dlgdiv = $('body').find(
			this.convertSelector('#' + this.selectorEscape(this.id))
		);
		const m: DialogOptions = {
			modal: modal,
			title: this.title,
			width: this.width,
			height: this.height,
			resizable: this.resizable,
			beforeClose: (ev, ui) => {
				this.beforeClose(ev, ui);
			}
		};
		if (p != null) {
			for (const k in p) {
				m[k] = p[k];
			}
		}
		logger.log('m = ', m);
		(dlgdiv as JQuery & { dialog: (options: DialogOptions) => JQuery }).dialog(m);
	}

	/**
	 * モーダルダイアログ表示を行います。
	 * @param p 追加プロパティ。
	 */
	public showModal(p?: Record<string, unknown>): void {
		this.show(true, p);
	}

	/**
	 * モードレスダイアログ表示を行います。
	 * @param p 追加プロパティ。
	 */
	public showModeless(p?: Record<string, unknown>): void {
		this.show(false, p);
	}

	/**
	 * ダイアログを閉じます。
	 */
	public close(): void {
		this.resetErrorStatus();
		const dlgdiv = $('body').find(
			this.convertSelector('#' + this.selectorEscape(this.id))
		);
		(dlgdiv as JQuery & { dialog: (command: string) => JQuery }).dialog('close');
	}
}
