// Write your code here
import ConfigurationContext from '../../context/ConfigurationContext'

import './index.css'

const ConfigurationController = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {
        showContent,
        showLeftNavbar,
        showRightNavbar,
        onToggleShowContent,
        onToggleShowLeftNavbar,
        onToggleShowRightNavbar,
      } = value

      const onChangeValue = event => {
        onToggleShowContent(event.target.value)
      }

      const onChangeLeftValue = event => {
        onToggleShowLeftNavbar(event.target.value)
      }
      const onChangeRightValue = event => {
        onToggleShowRightNavbar(event.target.value)
      }

      return (
        <div className="layout">
          <div className="layout1">
            <h1 className="head1">Layout</h1>
            <div className="input-con">
              <div className="input-con1">
                <input
                  className="input"
                  id="content"
                  onChange={onChangeValue}
                  type="checkBox"
                  checked={showContent}
                />
                <label htmlFor="content" className="label">
                  Content
                </label>
              </div>
              <div className="input-con1">
                <input
                  className="input"
                  id="left"
                  onChange={onChangeLeftValue}
                  type="checkBox"
                  checked={showLeftNavbar}
                />
                <label htmlFor="left" className="label">
                  Left Navbar
                </label>
              </div>
              <div className="input-con1">
                <input
                  className="input"
                  id="right"
                  onChange={onChangeRightValue}
                  type="checkBox"
                  checked={showRightNavbar}
                />
                <label htmlFor="right" className="label">
                  Right Navbar
                </label>
              </div>
            </div>
          </div>
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)
export default ConfigurationController
