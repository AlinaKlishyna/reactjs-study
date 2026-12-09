import React, { useEffect, useState } from "react"
import { IoCloseCircleSharp, IoHammerSharp } from "react-icons/io5"

const ImageButton = (props) => {
    return (
        <div>
            <IoCloseCircleSharp className="delete-icon" />
            <IoHammerSharp className="edit-icon" />
        </div>
    )
}

export default ImageButton
