/**
 * @fileOverview {@link ContextMenu}クラスを記述したファイルです。
 */

'use strict';

import { WebComponent } from '../controller/WebComponent.js';

// FIXME: ContextMenuの動作確認を行う。

type ContextMenuItem = {
	value: string | number;
	name: string;
};

type ContextMenuEvent = MouseEvent | TouchEvent;
type ContextMenuValue = string | number | null;

/**
 * コンテキストメニュークラス。
 */
export class ContextMenu extends WebComponent {
	
	/**
	 * メニュー項目リスト。
	 */
	declare itemList: ContextMenuItem[];
	
	/**
	 * メニュー選択を解決する関数。
	 */
	#resolv: ((value: ContextMenuValue) => void) | null = null;

	/**
	 * メニューオープンフラグ。
	 */
	#open = false;

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		logger.log('ContextMenu:', this);

		this.getParentForm()!.get()!.append(this.getHtml());

		this.find('li').on('click', (ev: JQuery.ClickEvent) => {
			if (this.#open) {
				const value = $(ev.currentTarget).attr('data-value') as string | number;
				logger.log(`value=${value}`);

				this.#resolv?.(value);
				this!.get()!.offset({ top: 0, left: 0 });
				this!.get()!.hide();
				this.#open = false;
			}
		});

		$('body').on('click', () => {
			this!.get()!.offset({ top: 0, left: 0 });
			this!.get()!.hide();
			this.#resolv?.(null);
			this.#open = false;
		});
	}

	/**
	 * コンテキストメニューのHTMLを取得します。
	 */
	private getHtml(): string {
		let html =
			`<ul id="${this.realId}" data-id="${this.id}" class="contextMenu">\n`;

		for (const item of this.itemList as ContextMenuItem[]) {
			html += `<li data-value="${item.value}">${item.name}</li>\n`;
		}

		return `${html}</ul>\n`;
	}

	/**
	 * メニューを選択します。
	 */
	public async select(ev: ContextMenuEvent): Promise<ContextMenuValue> {
		this.#open = true;

		let x: number;
		let y: number;

		if ('touches' in ev && ev.touches.length > 0) {
			x = ev.touches[0]!.pageX;
			y = ev.touches[0]!.pageY;
		} else {
			const mouseEvent = ev as MouseEvent;
			x = mouseEvent.clientX;
			y = mouseEvent.clientY;
		}

		const documentHeight = $(document).height() ?? 0;
		const menuHeight = this!.get()!.height() ?? 0;

		this!.get()!.offset({ top: y, left: x });
		this!.get()!.show();

		logger.log(`height=${documentHeight}`);
		logger.log(`y=${y}`);

		if (documentHeight < y + menuHeight) {
			logger.log('over');
			y = documentHeight - menuHeight - 30;
			this!.get()!.offset({ top: y });
		}

		return new Promise<ContextMenuValue>((resolve) => {
			this.#resolv = resolve;
		});
	}

	/**
	 * コンテキストメニューを閉じます。
	 */
	public close(): void {
		this.get()!.offset({ top: 0, left: 0 });
		this.get()!.hide();

		if (this.#open) {
			this.#resolv?.(null);
		}

		this.#open = false;
	}
}