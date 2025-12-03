import { Dispatch, ReactNode, createContext, useContext, useRef, useState } from 'react'

// ==================== 示例数据类型 ====================
export interface Example {
	id: string
	title: string
	description: string
	details?: string
}

export interface ExampleCategory {
	id: string
	value: Example[]
}

// ==================== 示例数据 ====================
export const EXAMPLES: ExampleCategory[] = [
	{
		id: 'Getting Started',
		value: [
			{
				id: 'basic',
				title: 'Basic Editor',
				description:
					'<p>A simple infinite canvas editor with all default features enabled.</p>',
				details:
					'<p>This is the most basic example, showcasing the default tldraw editor with no customizations.</p>',
			},
			{
				id: 'readonly',
				title: 'Read Only Mode',
				description: '<p>An editor that cannot be modified by the user.</p>',
				details:
					'<p>In this example, the editor is set to read-only mode, preventing any modifications.</p>',
			},
			{
				id: 'multiple',
				title: 'Multiple Editors',
				description: '<p>Multiple independent tldraw editors on the same page.</p>',
				details: '<p>This example shows how to run multiple tldraw instances on one page.</p>',
			},
		],
	},
	{
		id: 'Configuration',
		value: [
			{
				id: 'custom-config',
				title: 'Custom Configuration',
				description: '<p>Configure the editor with custom settings.</p>',
				details: '<p>Learn how to customize various editor behaviors and appearance.</p>',
			},
			{
				id: 'dark-mode',
				title: 'Dark Mode',
				description: '<p>Enable dark mode in the editor.</p>',
				details: '<p>Switch between light and dark themes.</p>',
			},
			{
				id: 'hide-ui',
				title: 'Hide UI',
				description: '<p>Hide the default UI elements.</p>',
				details: '<p>Create a minimal editor experience by hiding the toolbar and panels.</p>',
			},
		],
	},
	{
		id: 'Shapes & Tools',
		value: [
			{
				id: 'custom-shape',
				title: 'Custom Shape',
				description: '<p>Create a custom shape type.</p>',
				details: '<p>This example demonstrates how to extend tldraw with your own shape types.</p>',
			},
			{
				id: 'custom-tool',
				title: 'Custom Tool',
				description: '<p>Create a custom drawing tool.</p>',
				details: '<p>Learn how to implement custom tools that interact with the canvas.</p>',
			},
		],
	},
	{
		id: 'Advanced',
		value: [
			{
				id: 'sync',
				title: 'Real-time Sync',
				description: '<p>Multi-user collaboration with real-time synchronization.</p>',
				details: '<p>Enable multiple users to edit the same document simultaneously.</p>',
			},
			{
				id: 'api',
				title: 'API Integration',
				description: '<p>Integrate tldraw with external APIs.</p>',
				details: '<p>Save and load drawings from your backend.</p>',
			},
		],
	},
]

// ==================== Dialog Context ====================
const dialogContext = createContext<{
	example: Example | null
	setExampleDialog: Dispatch<Example | null>
}>({
	example: null,
	setExampleDialog: () => void null,
})

export function DialogContextProvider({ children }: { children: ReactNode }) {
	const [example, setExampleDialog] = useState<Example | null>(null)
	return (
		<dialogContext.Provider value={{ example, setExampleDialog }}>
			{children}
		</dialogContext.Provider>
	)
}

// ==================== Main ExampleSidebar Component ====================
export function ExampleSidebar({ children }: { children: ReactNode }) {
	const categories = EXAMPLES.map((e) => e.id)
	const [filterValue, setFilterValue] = useState('')

	const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFilterValue(e.target.value)
	}

	return (
		<DialogContextProvider>
			<div className="example">
				{/* ========== Sidebar ========== */}
				<nav className="example__sidebar scroll-light">
					{/* Header: Logo + Social Links */}
					<div className="example__sidebar__header">
						<a href="/" className="example__sidebar__header__logo">
							<TldrawLogo />
						</a>
						<div className="example__sidebar__header__socials">
							<a
								target="_blank"
								href="https://twitter.com/tldraw"
								rel="noopener noreferrer"
								title="twitter"
								className="hoverable"
							>
								<SocialIcon icon="twitter" />
							</a>
							<a
								target="_blank"
								href="https://github.com/tldraw/tldraw"
								rel="noopener noreferrer"
								title="github"
								className="hoverable"
							>
								<SocialIcon icon="github" />
							</a>
							<a
								target="_blank"
								href="https://discord.tldraw.com/?utm_source=examples&utm_medium=organic&utm_campaign=examples"
								rel="noopener noreferrer"
								title="discord"
								className="hoverable"
							>
								<SocialIcon icon="discord" />
							</a>
						</div>
					</div>

					{/* Navigation Links */}
					<div className="example__sidebar__header-links">
						<a className="example__sidebar__header-link" href="https://tldraw.dev">
							Develop
						</a>
					</div>

					{/* Search Filter */}
					<input
						className="example__sidebar__filter"
						placeholder="Filter…"
						value={filterValue}
						onChange={handleFilterChange}
					/>

					{/* Categories List */}
					<ul className="example__sidebar__categories scroll-light">
						{categories.map((currentCategory) => (
							<li key={currentCategory} className="example__sidebar__category">
								<h3 className="example__sidebar__category__header">{currentCategory}</h3>
								<ul className="example__sidebar__category__items">
									{EXAMPLES.find((category) => category.id === currentCategory)
										?.value.filter((example) => {
											const excludedWords = ['a', 'the', '', ' ']
											const terms = filterValue
												.toLowerCase()
												.split(' ')
												.filter((term) => !excludedWords.includes(term))
											if (!terms.length) return true
											return terms.some((term) =>
												example.title.toLowerCase().includes(term)
											)
										})
										.map((sidebarExample) => (
											<ExampleSidebarListItem
												key={sidebarExample.id}
												example={sidebarExample}
											/>
										))}
								</ul>
							</li>
						))}
					</ul>

					{/* Footer Links */}
					<div className="example__sidebar__footer-links">
						<a
							className="example__sidebar__footer-link example__sidebar__footer-link--grey"
							target="_blank"
							rel="noopener noreferrer"
							href="https://github.com/tldraw/tldraw/issues/new?assignees=&labels=Example%20Request&projects=&template=example_request.yml&title=%5BExample Request%5D%3A+"
						>
							Request an example
						</a>
						<a
							className="example__sidebar__footer-link example__sidebar__footer-link--grey"
							target="_blank"
							rel="noopener noreferrer"
							href="https://tldraw.dev/?utm_source=examples&utm_medium=organic&utm_campaign=examples"
						>
							Visit the docs
						</a>
					</div>
				</nav>

				{/* ========== Content Area ========== */}
				<div className="example__content" role="main">
					{children}
					<Dialogs />
				</div>
			</div>
		</DialogContextProvider>
	)
}

// ==================== List Item Component ====================
function ExampleSidebarListItem({ example }: { example: Example }) {
	const ref = useRef<HTMLLIElement>(null)
	const { setExampleDialog } = useContext(dialogContext)

	return (
		<li ref={ref} className="examples__sidebar__item" data-active="true">
			<a href="#" className="examples__sidebar__item__link">
				<span className="examples__sidebar__item__title">{example.title}</span>
				<div className="example__sidebar__item__buttons">
					<button
						className="example__sidebar__item__button hoverable"
						onClick={(e) => {
							e.preventDefault()
							setExampleDialog(example)
						}}
						aria-label="Info"
					>
						<InfoIcon />
					</button>
				</div>
			</a>
		</li>
	)
}

// ==================== Markdown Component ====================
function Markdown({
	sanitizedHtml,
	className = '',
}: {
	sanitizedHtml: string
	className?: string
}) {
	return (
		<div
			className={`examples__markdown ${className}`}
			dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
		/>
	)
}

// ==================== Dialog Component ====================
function Dialogs() {
	const { example, setExampleDialog } = useContext(dialogContext)
	if (!example) return null

	return (
		<>
			<div
				className="example__dialog__overlay"
				onClick={() => setExampleDialog(null)}
				role="presentation"
			/>
			<div className="example__dialog__content">
				<h1>{example.title}</h1>
				<Markdown sanitizedHtml={example.description} className="example__dialog__markdown" />
				{example.details && (
					<Markdown sanitizedHtml={example.details} className="example__dialog__markdown" />
				)}
				<div className="example__dialog__actions">
					<button
						className="example__dialog__close"
						onClick={() => setExampleDialog(null)}
					>
						Close
					</button>
				</div>
			</div>
		</>
	)
}

// ==================== Icon Components ====================

// 社交图标使用 CSS mask 方式（与 apps/examples 一致）
function SocialIcon({ icon }: { icon: 'twitter' | 'github' | 'discord' }) {
	return (
		<div
			className="example__sidebar__icon"
			style={{
				mask: `url(/icons/${icon}.svg) center 100% / 100% no-repeat`,
				WebkitMask: `url(/icons/${icon}.svg) center 100% / 100% no-repeat`,
				width: 16,
				height: 16,
			}}
		/>
	)
}

function InfoIcon() {
	return (
		<svg
			width="15"
			height="15"
			viewBox="0 0 15 15"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M7.49991 0.876892C3.84222 0.876892 0.877075 3.84204 0.877075 7.49972C0.877075 11.1574 3.84222 14.1226 7.49991 14.1226C11.1576 14.1226 14.1227 11.1574 14.1227 7.49972C14.1227 3.84204 11.1576 0.876892 7.49991 0.876892ZM1.82707 7.49972C1.82707 4.36671 4.36689 1.82689 7.49991 1.82689C10.6329 1.82689 13.1727 4.36671 13.1727 7.49972C13.1727 10.6327 10.6329 13.1726 7.49991 13.1726C4.36689 13.1726 1.82707 10.6327 1.82707 7.49972ZM8.24992 4.49999C8.24992 4.9142 7.91413 5.24999 7.49992 5.24999C7.08571 5.24999 6.74992 4.9142 6.74992 4.49999C6.74992 4.08577 7.08571 3.74999 7.49992 3.74999C7.91413 3.74999 8.24992 4.08577 8.24992 4.49999ZM6.00003 5.99999H6.50003H7.50003C7.77618 5.99999 8.00003 6.22384 8.00003 6.49999V9.99999H8.50003H9.00003V11H8.50003H7.50003H6.50003H6.00003V9.99999H6.50003H7.00003V6.99999H6.50003H6.00003V5.99999Z"
				fill="currentColor"
				fillRule="evenodd"
				clipRule="evenodd"
			/>
		</svg>
	)
}

function TldrawLogo() {
	// 简单的 tldraw 品牌文本标志
	return (
		<span
			style={{
				fontSize: '16px',
				fontWeight: 700,
				color: 'currentColor',
				display: 'inline-flex',
				alignItems: 'center',
				justifyContent: 'center',
				height: '18px',
			}}
		>
			tldraw
		</span>
	)
}
