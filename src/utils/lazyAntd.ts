// Utility to lazy-load Ant Design Vue components and their styles
export async function loadAntdComponent(componentName: string) {
  // map component names to import paths (Ant Design Vue exports components individually)
  switch (componentName) {
    case 'Button': {
      // dynamic import of component and style
      // @ts-ignore: dynamic style import may not have types until dependency is installed
      const [{ default: Button }, style] = await Promise.all([
        import('ant-design-vue/es/button'),
        // @ts-ignore
        import('ant-design-vue/es/button/style/css')
      ])
      return { component: Button, style }
    }
    default:
      throw new Error(`Unsupported component: ${componentName}`)
  }
}
