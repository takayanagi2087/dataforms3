/**
 * @fileOverview {@link Field}クラスを記述したファイルです。
 */

'use strict';

import { ValidationError } from '../../validator/ValidationError.js';
import { RequiredValidator } from '../../validator/RequiredValidator.js';
import { WebComponent } from '../../controller/WebComponent.js';
import { JsonResponse } from '../../response/JsonResponse.js';
import { Form } from '../../controller/Form.js';
import { HtmlTable } from '../../htmltable/HtmlTable.js';

/**
 * @class Field
 * フィールドクラス。
 * <pre>
 * 各種フィールドの基底クラスです。
 * </pre>
 * @extends WebComponent
 */
export class Field<GET_TYPE = unknown, SET_TYPE = unknown> extends WebComponent {
	

	// IME入力フラグ
	#isComposing = false;

	declare label: string | null;
	declare relationDataAcquisition: boolean;
	declare relationDataEvent: string;
	declare autocomplete: boolean;
	declare calcEventField: boolean;
	declare readonly: boolean;
	declare ajaxParameter: string;
	declare validatorList: any[];
	declare validators: any[];
	declare value: GET_TYPE;
	declare parent: any;
	declare id: string;
	declare realId: string;

	public currentSortOrder: string | null;
	public sortOrder: string | null;
	
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.currentSortOrder = null;
		this.sortOrder = null;
	}


	
	/**
	 * HTMLエレメントとの対応付けを行います。
	 * 関連データ取得がtrueの場合、blurイベントに関連データ取得処理を登録します。
	 * Autocompleteが有効な場合、Autocompleteの設定を行います。
	 * 計算イベント発生フィールドの場合、changeイベントで計算処理を呼び出すように設定します。
	 */
	public override attach(): void {
		super.attach();

		this.get()!.on('compositionstart', () => {
			this.#isComposing = true;
		});
		this.get()!.on('compositionend', () => {
			this.#isComposing = false;
		});

		if (this.label == null) {
			this.label = this.getLabel();
		}
		// nameが指定されていない場合nameにidを設定.
		const comp = this.parent.get(this.id);
		if (comp.attr('name') == null) {
			comp.attr('name', comp.attr(this.getIdAttribute()));
		}
		this.backupStyle();
		if (this.relationDataAcquisition) {
			if (this.relationDataEvent === 'BLUR') {
				comp.on('blur', (ev: JQuery.BlurEvent) => {
					this.adjustIdIndex($(ev.currentTarget as HTMLElement));
					void this.getRelationData();
				});
			} else {
				comp.on('change', (ev: JQuery.ChangeEvent) => {
					this.adjustIdIndex($(ev.currentTarget as HTMLElement));
					void this.getRelationData();
				});
			}
		}
		this.get()!.prop('fieldObject', this);
		if (this.autocomplete) {
			this.setAutocomplete();
		}
		if (this.calcEventField) {
			comp.on('change', (ev: JQuery.ChangeEvent) => {
				this.callOnCalc($(ev.currentTarget as HTMLElement));
			});
		}
		if (this.readonly) {
			this.lock(true);
		}
	}

	/**
	 * テーブルに配置されたフィールドidのインデックスを調整します。
	 * @param jq 調整するフィールドのjQueryオブジェクト。
	 */
	protected adjustIdIndex(jq: JQuery<HTMLElement>): void {
		this.id = jq.attr(this.getIdAttribute()) ?? this.id;
		this.realId = jq.attr('id') ?? this.realId;
	}

	/**
	 * 親フォームのonCalcメソットを呼び出します。
	 * @param f フィールド。
	 */
	protected callOnCalc(f: JQuery<HTMLElement>): void {
		const form = this.getParentForm() as Form;
		form.onCalc(f);
	}

	/**
	 * バリデータの初期化を行います。
	 * @param vlist バリデータリスト.
	 */
	public initValidator(vlist: any[]): void {
		this.validators = [];
		for (let i = 0; i < vlist.length; i++) {
			const v = vlist[i];
			const validator = this.newInstance(v);
			validator.init();
			this.validators[i] = validator;
		}
	}

	/**
	 * Autocomplete等の際にサーバに送信するパラメータを取得します。
	 * @returns サーバに送信するQueryString形式のパラメータ。
	 */
	private getAjaxParameter(): string {
		if (this.ajaxParameter === 'FORM') {
			return this.getParentForm().get()!.serialize() + '&currentFieldId=' + this.id;
		} else {
			return this.id + '=' + this.get()!.val() + '&currentFieldId=' + this.id;
		}
	}

	/**
	 * フィールドのラベルエレメントを取得します。
	 * @returns フィールドに対応したラベルを取得します。
	 */
	public getLabelElement(): JQuery<HTMLElement> | null {
		let label: JQuery<HTMLElement> | null = null;
		const tag = this.parent.find("label[for='" + this.id + "']");
		if (tag.length > 0) {
			// ラベルのIDが指定されていた場合の処理.
			label = tag;
		} else {
			// フィールドに対応したラベルを探す処理.
			let l = this.parent.get(this.id).prev('label:last');
			if (l.length > 0) {
				label = l;
			} else {
				l = this.parent.get(this.id).parent(':last').prev().find('label:first');
				if (l.length > 0) {
					label = l;
				} else {
					l = this.parent.get(this.id).parent(':last').prev();
					label = l;
					if (label!.text().length === 0) {
						l = this.parent.get(this.id).parents('td:last').prev();
						label = l;
					}
				}
			}
			if (label == null || label.length === 0) {
				let l = this.parent.get(this.id + '[0]').parent(':last').prev('label:last');
				if (l.length > 0) {
					label = l;
				} else {
					l = this.parent.get(this.id + '[0]').parent(':last').parent(':last').prev().find('label:first');
					if (l.length > 0) {
						label = l;
					} else {
						l = this.parent.get(this.id + '[0]').parent(':last').parent(':last').prev();
						label = l;
					}
				}
			}
		}
		return label;
	}

	/**
	 * フィールドのラベル文字列を取得する。
	 * @return フィールドに対応したラベル文字列。
	 */
	public getLabel(): string {
		let labelstr = this.id;
		const label = this.getLabelElement();
		if (label != null) {
			labelstr = label.html() ?? labelstr;
		}
		return labelstr;
	}

	/**
	 * 初期化処理を行います。
	 */
	public override init(): void {
		super.init();
		this.initValidator(this.validatorList);
	}

	/**
	 * 属性のバックアップをとります。
	 */
	protected backupStyle(): void {
		const comp = this.get();
		comp!.prop('readonly-bak', comp!.prop('readonly'));
	}

	/**
	 * 関連データの更新後に呼び出されるメソッドです。
	 */
	protected onUpdateRelationField(data?: Record<string, unknown>): void {
		logger.log('onUpdateRelationField=', data);
	}

	/**
	 * 関連データの取得を行います。
	 * 関連データ取得がONの場合フィールド値の更新時にこの処理が呼ばれます。
	 * 各フィールドのgetRelationDataメソッドが呼び出され、その結果を親フォームに設定します。
	 */
	public async getRelationData(): Promise<void> {
		try {
			const m = this.getWebMethod('getRelationData');
			const form = this.getParentForm();
			const param = this.getAjaxParameter();
			const ret = await m.execute(param);
			if (ret.status === JsonResponse.SUCCESS) {
				for (const k in ret.result) {
					if (Array.isArray(ret.result[k])) {
						const t = form.getComponent(k) as unknown as HtmlTable;
						if (t != null && typeof t.setTableData === 'function') {
							t.setTableData(ret.result[k]);
						}
					} else {
						form.setFieldValue(k, ret.result[k]);
					}
				}
				this.onUpdateRelationField(ret.result);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * INPUTまたはSELECTタグへ値を設定します。
	 * @param comp 値を設定するコンポーネント。
	 * @param value 値.
	 */
	public setInputValue(comp: JQuery, value: unknown): void {
		if (value === null || value === undefined) {
			// undefined をそのまま渡すと getter になってしまうのを防ぐため空文字にする
			comp.val("");
			return;
		}
		if (typeof value === "string" || typeof value === "number") {
			// string と number なら as any なしで安全に渡せる！
			comp.val(value);
		} else {
			// 数値、文字列以外はそれぞれの型のフィールでで対応。
			comp.val("");
		}
	}

	/**
	 * SPAN等の表示用タグへ値を設定します。
	 * @param comp 値を設定するコンポーネント。
	 * @param value 値。
	 */
	public setTextValue(comp: JQuery, value: unknown): void {
		if (value == null) {
			comp.text('');
		} else {
			comp.text(String(value));
		}
	}

	/**
	 * 値を設定します。
	 * @param value 設定値。
	 */
	public setValue(value: SET_TYPE): void {
		const comp = this.get();
		if (comp != null) {
			const tag = comp.prop('tagName');
			if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
				this.setInputValue(comp, value);
			} else {
				this.setTextValue(comp, value);
			}
		}
	}

	/**
	 * 値を取得します。
	 * @return 値。
	 */
	public getValue(): GET_TYPE {
		const comp = this.get();
		if (comp != null) {
			const tag = comp.prop('tagName');
			if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
				return comp.val() as GET_TYPE;
			} else {
				return comp.text() as GET_TYPE;
			}
		} else {
			return null  as GET_TYPE;
		}
	}

	/**
	 * フィールドの検証を行ないます。
	 * 各フィールドのバリデータを呼び出します。
	 * 追加のチェックが必要な場合、このメソッドをオーバーライドします。
	 * @returns 検証結果。問題が発生しなければnullを返します。
	 */
	public validate(): ValidationError | null {
		const val = this.get()!.val();
		this.value = val as GET_TYPE;
		if (this.validators != null) {
			for (let i = 0; i < this.validators.length; i++) {
				const v = this.validators[i];
				if (v.validate(val) === false) {
					const msg = v.getMessage(this.label);
					return new ValidationError(this.id, msg);
				}
			}
		}
		return null;
	}

	/**
	 * データ確認用のspanタグを作成します。
	 * checkbox,raido,select等のフィールドをロックした場合、元々のコントロールを隠し
	 * &lt;span&gt;タグで値を表示します。
	 * @param comp 対応するコンポーネント。
	 * @returns 作成したspan要素。
	 */
	protected addSpan(comp: JQuery<HTMLElement>): JQuery<HTMLElement> {
		const spanid = this.id + '_span';
		let span = this.parent.get(spanid);
		if (span.length === 0) {
			comp.after("<span data-id='" + spanid + "' id='" + this.realId + "_span' class='selectSpan'></span>");
			span = this.parent.get(spanid);
		}
		return span;
	}

	/**
	 * テキストボックスをロックします。
	 * @param lk ロックする場合true。
	 */
	private lockTextbox(lk: boolean): void {
		const comp = this.get();
		if (comp != null) {
			if (lk) {
				comp.prop('readonly', true);
				comp.css('border-style', 'none');
				comp.css('outline', 'none');
				comp.addClass('lockedTextbox');
			} else {
				comp.prop('readonly', comp.prop('readonly-bak'));
				comp.css('border-style', '');
				comp.css('outline', '');
				comp.removeClass('lockedTextbox');
			}
		}
	}

	/**
	 * ラジオボタンをロックします。
	 * @param lk ロックする場合true。
	 */
	private lockRadio(lk: boolean): void {
		const comp = this.get();
		if (comp != null) {
			const block = comp.parent('span');
			let v: unknown = '';
			comp.each((_, el) => {
				if ($(el).prop('checked')) {
					v = $(el).val();
				}
			});
			const span = this.addSpan(block);
			if (lk) {
				block.hide();
				span.show();
				this.setTextValue(span, v);
			} else {
				block.show();
				span.hide();
			}
		}
	}

	/**
	 * チェックボックスをロックします。
	 * @param lk ロックする場合true。
	 */
	private lockCheckbox(lk: boolean): void {
		const comp = this.get();
		if (comp != null) {
			const block = comp.parent('span');
			const v: unknown[] = [];
			comp.each((_, el) => {
				if ($(el).prop('checked')) {
					v.push($(el).val());
				}
			});
			const span = this.addSpan(block);
			if (lk) {
				block.hide();
				span.show();
				this.setTextValue(span, v);
			} else {
				block.show();
				span.hide();
			}
		}
	}

	/**
	 * ファイルフィールドをロックします。
	 * @param lk ロックする場合true。
	 */
	private lockFile(lk: boolean): void {
		const comp = this.get();
		if (comp != null) {
			const selbtn = this.parent.get(this.id + '_sel');
			const delbtn = this.parent.get(this.id + '_del');
			const fnlink = this.parent.get(this.id + '_link');
			if (lk) {
				selbtn.hide();
				delbtn.hide();
				if (String(comp.val()).length > 0) {
					comp.next('a:first').hide();
				}
			} else {
				selbtn.show();
				const v = fnlink.attr('href');
				if (v != null && v.length > 0) {
					delbtn.show();
				} else {
					delbtn.hide();
				}
				comp.next('a:first').show();
			}
		}
	}

	/**
	 * SELECTをロックします。
	 * @param lk ロックする場合true。
	 */
	private lockSelect(lk: boolean): void {
		const comp = this.get();
		if (comp != null) {
			if (lk) {
				comp.css('border-style', 'none');
				comp.css('outline', 'none');
				comp.css('pointer-events', 'none');
				comp.css('appearance', 'none');
				comp.on('keydown keypress keyup', (event: JQuery.Event) => {
					event.preventDefault();
					return false;
				});
			} else {
				comp.css('border-style', '');
				comp.css('outline', '');
				comp.css('pointer-events', 'auto');
				comp.css('appearance', 'auto');
				comp.off('keydown keypress keyup');
			}
		}
	}

	/**
	 * フィールドのロック/ロック解除を行ないます。
	 * @param lk ロックする場合true。
	 */
	public lock(lk: boolean): void {
		if (lk === false && this.readonly === true) {
			return;
		}
		const comp = this.get();
		if (comp != null) {
			const tag = String(comp.prop('tagName'));
			const type = String(comp.prop('type') ?? '').toLowerCase();
			if ((tag === 'INPUT' && (
				type === 'text' ||
				type === 'password' ||
				type === 'email' ||
				type === 'url' ||
				type === 'tel' ||
				type === 'number'
			)) || tag === 'TEXTAREA') {
				this.lockTextbox(lk);
			} else if (tag === 'INPUT' && type === 'radio') {
				this.lockRadio(lk);
			} else if (tag === 'INPUT' && type === 'checkbox') {
				this.lockCheckbox(lk);
			} else if (tag === 'INPUT' && type === 'file') {
				this.lockFile(lk);
			} else if (tag === 'SELECT') {
				this.lockSelect(lk);
			}
		}
	}

	/**
	 * 必須入力フィールドがどうかを判定します。
	 * 指定されたフィールドがテキスト入力フィールとまたはSELECTでかつ
	 * 必須バリデータが設定されている場合trueを返します。
	 * @param [el] フィールドに対応するjQueryオブジェクト。HTMLテーブル中のフィールドの場合指定します。
	 */
	public isRequired(el?: JQuery<HTMLElement> | null): boolean {
		if (el == null) {
			el = this.get();
		}
		if (el != null) {
			const tag = el.prop('tagName');
			if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
				for (let i = 0; i < this.validatorList.length; i++) {
					const v = this.newInstance(this.validatorList[i]);
					if (v.constructor.name === 'RequiredValidator'
					   || v.constructor.name === 'DisplayedRequiredValidator') {
						return true;
					}
				}
			}
		}
		return false;
	}

	/**
	 * 必須設定を切り替えます。
	 * @param required 必須フラグ。 
	 */
	public setRequired(required: boolean): void {
		if (!required) {
			const vlist: any[] = [];
			for (let i = 0; i < this.validators.length; i++) {
				if (!(this.validators[i] instanceof RequiredValidator)) {
					vlist.push(this.validators[i]);
				}
			}
			this.validators = vlist;
		} else {
			let req = false;
			for (let i = 0; i < this.validators.length; i++) {
				if (this.validators[i] instanceof RequiredValidator) {
					req = true;
				}
			}
			if (!req) {
				const v = new RequiredValidator();
				this.validators.push(v);
			}
		}
		if (required) {
			const e = this.getLabelElement();
			e?.addClass('requiredFieldLabel');
		} else {
			const e = this.getLabelElement();
			e?.removeClass('requiredFieldLabel');
		}
	}

	/**
	 * 入力補完データを取得します。
	 * 対応するフィールドのgetAutocompleteSourceを呼び出し、入力候補を取得します。
	 * @param リスト設定メソッド.
	 */
	protected async getSource(res: (list: any[]) => void): Promise<void> {
		// IME入力中の場合はリストを表示しない
		if (this.#isComposing) {
			return;
		}
		try {
			const method = this.getWebMethod('getAutocompleteSource');
			const param = this.getAjaxParameter();
			const ret = await method.execute(param);
			if (ret.status === JsonResponse.SUCCESS) {
				const list: any[] = [];
				for (let i = 0; i < ret.result.length; i++) {
					const m = ret.result[i];
					for (const key in m) {
						const v = m[key];
						if (typeof v === 'string') {
							// サニタイズをエスケープする。
							m[key] = this.safeUnescape(v);
						}
					}
					list.push(m);
				}
				res(list);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * autocompleteの選択時の処理を記述します。
	 */
	protected onAutocompleteSelected(): void {
		if (!this.relationDataAcquisition) {
			this.onUpdateRelationField();
		}
	}

	/**
	 * Autocompleteの設定を行います。
	 */
	public setAutocomplete(): void {
		const fld = this.get();
		if (fld != null) {
			fld.autocomplete({
				search: (ev) => {
					this.adjustIdIndex($(ev.currentTarget as HTMLElement));
				},
				source: (_: unknown, res: (list: any[]) => void) => {
					void this.getSource(res);
				},
				select: (ev, ui: any) => {
					for (const k in ui.item) {
						if (k === 'label') {
						} else if (k === 'value') {
						} else {
							if (this.parent instanceof Form) {
								this.parent.setFieldValue(k, ui.item[k]);
							} else if (this.parent instanceof HtmlTable) {
								if (this.parent.parent != null) {
									const frm = this.parent.parent as Form;
									frm.setFieldValue(k, ui.item[k]);
								}
							}
						}
					}
					if (this.calcEventField) {
						logger.log('thisField.calcEventField=' + this.calcEventField);
						const form = this.getParentForm();
						form.onCalc($(ev.currentTarget as HTMLElement));
					}
					this.onAutocompleteSelected();
				}
			});
		}
	}

	/**
	 * フィールドのIDが変更された場合呼び出されます。
	 * EditableHtmlTableの場合、行追加/削除やソートによって、各フィールドのIDが変化します。
	 * DateField等はIDが変わると、datepickerの動作がおかしくなるため、このメソッドで、
	 * datepickerを再作成を行います。
	 */
	public onIdChange(): void {
	}

	/**
	 * フィールドが削除された場合呼び出されます。
	 * HtmlTableのデータ更新時やEdiatableHtmlTableの行削除時等フィールドが、削除されるタイミングで
	 * 呼び出されます。通常イベントハンドラ等の削除を行います。
	 */
	public onDestroy(): void {
		this.get()!.unbind();
	}

	/**
	 * マップ中の対応フィールドを比較します。
	 * @param a 比較対象のマップ1。
	 * @param b 比較対象のマップ2。
	 * @returns 比較結果。
	 */
	protected comp(a: Record<string, any>, b: Record<string, any>): number {
		let ret = 0;
		if (a[this.id].toString() < b[this.id].toString()) {
			ret = -1;
		} else if (a[this.id].toString() > b[this.id].toString()) {
			ret = 1;
		}
		return ret;
	}

	/**
	 * 同一フォーム内の別フィールドまたは同一テーブルの同一行内のフィールドを取得します。
	 * @param id 取得するフィールドID。
	 * @returns フィールド。
	 */
	public getNearField(id: string): any {
		const tableId = this.getHtmlTableId(this.id);
		if (tableId != null) {
			return this.parent.getSameRowField(this, id);
		} else {
			return this.parent.getComponent(id);
		}
	}

	/**
	 * 安全なunescape処理。
	 * @param 入力文字列。
	 * @return unescape結果。
	 * 
	 */
	public safeUnescape(escapedValue: string | null | undefined): string {
		if (!escapedValue) return '';

		// 文字列を「text/html」としてブラウザのメモリ上で安全にパース
		const parser = new DOMParser();
		const doc = parser.parseFromString(escapedValue, 'text/html');

		// パースされたドキュメントのbodyからテキストのみを抽出して返す
		return doc.body.textContent || '';
	}
}
