import { useCallback, useState } from 'react'
import { T, TldrawUiButton, TldrawUiButtonIcon, TldrawUiInput, useEditor } from 'tldraw'
import { SendIcon } from '../../components/icons/SendIcon'
import { NODE_HEADER_HEIGHT_PX, NODE_ROW_HEIGHT_PX, NODE_WIDTH_PX } from '../../constants'
import { getAllConnectedNodes } from '../nodePorts'
import { NodeDefinition, NodeComponentProps, updateNode } from './shared'

/**
 * Chat message node - for AI conversations
 */
export type MessageNode = T.TypeOf<typeof MessageNode>
export const MessageNode = T.object({
	type: T.literal('message'),
	userMessage: T.string,
	assistantMessage: T.string,
})

export class MessageNodeDefinition extends NodeDefinition<MessageNode> {
	static override type = 'message' as const
	static validator = MessageNode
	override title = '💬 Message'
	override heading = 'Chat'
	override icon = <SendIcon />

	getDefault(): MessageNode {
		return {
			type: 'message',
			userMessage: '',
			assistantMessage: '',
		}
	}

	getBodyHeightPx(node: MessageNode): number {
		// 基础高度：label + textarea (3 rows) + button + padding
		let height = 140 // 基础输入区域高度

		// 如果有回复，增加回复区域的高度
		if (node.assistantMessage) {
			const lines = Math.ceil(node.assistantMessage.length / 35)
			height += Math.max(lines * 20, 80) // 最小80px的回复区域
		}

		return height
	}

	override getPorts() {
		return {
			input: { id: 'input', side: 'top' as const },
			output: { id: 'output', side: 'bottom' as const },
		}
	}

	Component = MessageNodeComponent

	computeOutput(_node: MessageNode) {
		// Chat 节点没有计算输出，只用于显示对话
		return null
	}

	getOutputInfo(_shape: any, _node: MessageNode, _inputs: any) {
		// Chat 节点不提供输出信息
		return {}
	}
}

function MessageNodeComponent({ node, shape }: NodeComponentProps<MessageNode>) {
	const editor = useEditor()
	const [isLoading, setIsLoading] = useState(false)

	const handleSend = useCallback(async () => {
		if (!node.userMessage.trim()) return

		setIsLoading(true)

		// 模拟 AI 回复（实际项目中这里调用 API）
		setTimeout(() => {
			updateNode(
				editor,
				shape,
				() => ({
					...node,
					assistantMessage: `收到你的消息："${node.userMessage}"。\n\n这是一个模拟回复。实际使用时需要连接 AI API。`,
				})
			)
			setIsLoading(false)
		}, 1000)
	}, [editor, shape, node])

	return (
		<div className="MessageNode-container">
			{/* 用户输入 */}
			<div className="MessageNode-input-section">
				<label className="MessageNode-label">Your Message</label>
				<textarea
					className="MessageNode-input"
					value={node.userMessage}
					onChange={(e) => {
						updateNode(
							editor,
							shape,
							() => ({
								...node,
								userMessage: e.currentTarget.value,
							})
						)
					}}
					placeholder="Type your message here..."
					rows={3}
				/>
				<button
					className={`MessageNode-send-button ${isLoading ? 'MessageNode-send-button_loading' : ''}`}
					onClick={handleSend}
					disabled={!node.userMessage.trim() || isLoading}
				>
					<SendIcon />
					<span>{isLoading ? 'Sending...' : 'Send Message'}</span>
				</button>
			</div>

			{/* AI 回复 */}
			{node.assistantMessage && (
				<div className="MessageNode-response">
					<div className="MessageNode-response-label">AI Response</div>
					<div className="MessageNode-response-text">{node.assistantMessage}</div>
				</div>
			)}
		</div>
	)
}
