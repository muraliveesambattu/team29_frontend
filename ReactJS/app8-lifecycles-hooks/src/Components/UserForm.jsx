import React, { Component } from 'react'

export default class UserForm extends Component {
    render() {
        const { id, name, email, username, phone, website } = this.props.user;
        const { handleChange,handleSubmit,handleUpdate,isEdit } = this.props
        return (
            <div>
                <form>
                    <div>
                        <label htmlFor="id">ID</label>
                        <input type="number" id="id" name="id" value={id} onChange={handleChange} />
                    </div>

                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" value={name} onChange={handleChange}/>
                    </div>

                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" value={email} onChange={handleChange}/>
                    </div>

                    <div>
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" name="username" value={username} onChange={handleChange}/>
                    </div>

                    <div>
                        <label htmlFor="phone">Phone</label>
                        <input type="tel" id="phone" name="phone" value={phone} onChange={handleChange}/>
                    </div>

                    <div>
                        <label htmlFor="website">Website</label>
                        <input type="url" id="website" name="website" value={website} onChange={handleChange}/>
                    </div>
                    {isEdit ? <button type="button" onClick={handleUpdate}>Update</button> : <button type="button" onClick={handleSubmit}>Submit</button>}
                    
                    
                </form>
            </div>
        )
    }
}
